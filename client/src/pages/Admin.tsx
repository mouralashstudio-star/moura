import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase, supabaseEnabled } from "@/lib/supabase";
import {
  DEFAULT_CONTENT,
  mergeContent,
  type SiteContent,
  type Service,
  type Testimonial,
  type FaqItem,
  type GalleryImage,
  type ScheduleDay,
} from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { LogIn, LogOut, Save, Plus, Trash2, Sparkles, ExternalLink, RotateCcw } from "lucide-react";

type SaveState = "idle" | "saving" | "saved" | "error";

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  if (!supabaseEnabled) return <SupabaseDisabledMessage />;
  if (authLoading) return <CenteredMessage text="Carregando..." />;
  if (!session) return <LoginForm />;
  return <ContentEditor session={session} />;
}

function SupabaseDisabledMessage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#FDF2F0]/50">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
        <Sparkles className="w-10 h-10 text-[#B76E79] mx-auto mb-3" />
        <h1 className="text-2xl mb-2" style={{ fontFamily: "var(--font-serif)" }}>
          Painel indisponível
        </h1>
        <p className="text-foreground/70 text-sm">
          As variáveis <code className="bg-[#FDF2F0] px-1 rounded">VITE_SUPABASE_URL</code> e{" "}
          <code className="bg-[#FDF2F0] px-1 rounded">VITE_SUPABASE_ANON_KEY</code> não estão
          configuradas. Consulte <code>docs/ADMIN.md</code>.
        </p>
      </div>
    </div>
  );
}

function CenteredMessage({ text }: { text: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center text-foreground/60">{text}</div>
  );
}

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      toast.error("Login falhou", { description: error.message });
    } else {
      toast.success("Bem-vinda de volta 💄");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-[#FDF2F0] via-white to-[#FDF2F0]/50">
      <form
        onSubmit={handleLogin}
        className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-sm space-y-5"
      >
        <div className="text-center mb-2">
          <Sparkles className="w-8 h-8 text-[#B76E79] mx-auto mb-2" />
          <h1 className="text-2xl" style={{ fontFamily: "var(--font-serif)" }}>
            Painel <em className="text-[#B76E79]">Moura Lash</em>
          </h1>
          <p className="text-xs text-foreground/50 mt-1">
            Acesso restrito à administração do site
          </p>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password">Senha</Label>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <Button type="submit" disabled={loading} className="w-full bg-[#B76E79] hover:bg-[#a35e68]">
          <LogIn className="w-4 h-4 mr-2" /> {loading ? "Entrando..." : "Entrar"}
        </Button>
      </form>
    </div>
  );
}

function ContentEditor({ session }: { session: Session }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    (async () => {
      const { data, error } = await supabase
        .from("site_content")
        .select("content")
        .eq("id", 1)
        .maybeSingle();
      if (error) {
        toast.error("Falha ao carregar conteúdo", { description: error.message });
      } else if (data?.content) {
        setContent(mergeContent(DEFAULT_CONTENT, data.content));
      }
      setLoaded(true);
    })();
  }, []);

  const save = async () => {
    if (!supabase) return;
    setSaveState("saving");
    const { error } = await supabase
      .from("site_content")
      .upsert({ id: 1, content, updated_at: new Date().toISOString() });
    if (error) {
      setSaveState("error");
      toast.error("Erro ao salvar", { description: error.message });
    } else {
      setSaveState("saved");
      toast.success("Salvo! Mudanças já refletem no site.");
      setTimeout(() => setSaveState("idle"), 2500);
    }
  };

  const resetToDefaults = () => {
    if (confirm("Restaurar todos os textos para os padrões de fábrica? Suas edições serão perdidas.")) {
      setContent(DEFAULT_CONTENT);
      toast.info("Conteúdo resetado. Clique em Salvar para confirmar.");
    }
  };

  const signOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  if (!loaded) return <CenteredMessage text="Carregando conteúdo..." />;

  return (
    <div className="min-h-screen bg-[#FAF8F7] pb-24">
      <header className="sticky top-0 z-10 bg-white border-b border-[#B76E79]/10 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#B76E79]" />
            <h1 className="text-lg" style={{ fontFamily: "var(--font-serif)" }}>
              Painel <em className="text-[#B76E79]">Moura Lash</em>
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs text-foreground/50 hidden sm:flex">
            {session.user.email}
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-foreground/50 hover:text-[#B76E79] inline-flex items-center gap-1"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Ver site
            </a>
            <Button
              size="sm"
              variant="outline"
              onClick={resetToDefaults}
              className="text-xs"
              title="Restaurar padrões"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </Button>
            <Button size="sm" variant="outline" onClick={signOut} className="text-xs">
              <LogOut className="w-3.5 h-3.5 mr-1" /> Sair
            </Button>
            <Button
              size="sm"
              onClick={save}
              disabled={saveState === "saving"}
              className="bg-[#B76E79] hover:bg-[#a35e68] text-xs"
            >
              <Save className="w-3.5 h-3.5 mr-1" />
              {saveState === "saving" ? "Salvando..." : saveState === "saved" ? "Salvo ✓" : "Salvar"}
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-10">
        <BrandEditor content={content} setContent={setContent} />
        <ContactEditor content={content} setContent={setContent} />
        <ScheduleEditor content={content} setContent={setContent} />
        <AboutEditor content={content} setContent={setContent} />
        <ServicesEditor content={content} setContent={setContent} />
        <GalleryEditor content={content} setContent={setContent} />
        <TestimonialsEditor content={content} setContent={setContent} />
        <FaqEditor content={content} setContent={setContent} />

        <div className="flex justify-end pt-6 border-t border-[#B76E79]/10">
          <Button
            size="lg"
            onClick={save}
            disabled={saveState === "saving"}
            className="bg-[#B76E79] hover:bg-[#a35e68]"
          >
            <Save className="w-4 h-4 mr-2" />
            {saveState === "saving" ? "Salvando..." : "Salvar todas as alterações"}
          </Button>
        </div>
      </main>
    </div>
  );
}

type EditorProps = {
  content: SiteContent;
  setContent: React.Dispatch<React.SetStateAction<SiteContent>>;
};

function Section({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-white rounded-2xl shadow-sm p-6 border border-[#B76E79]/10">
      <h2 className="text-xl mb-1" style={{ fontFamily: "var(--font-serif)" }}>
        {title}
      </h2>
      {hint ? <p className="text-xs text-foreground/50 mb-4">{hint}</p> : <div className="mb-4" />}
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">{label}</Label>
      {children}
      {hint ? <p className="text-xs text-foreground/40">{hint}</p> : null}
    </div>
  );
}

function BrandEditor({ content, setContent }: EditorProps) {
  const set = (k: keyof SiteContent["brand"], v: string) =>
    setContent((c) => ({ ...c, brand: { ...c.brand, [k]: v } }));
  return (
    <Section title="Marca e Hero" hint="Título grande da capa, subtítulo, CTA e imagem de fundo.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Nome">
          <Input value={content.brand.name} onChange={(e) => set("name", e.target.value)} />
        </Field>
        <Field label="Localização (pequeno texto abaixo do CTA)">
          <Input
            value={content.brand.heroLocation}
            onChange={(e) => set("heroLocation", e.target.value)}
          />
        </Field>
        <Field label="Título da Hero (parte A)">
          <Input
            value={content.brand.heroTitleA}
            onChange={(e) => set("heroTitleA", e.target.value)}
          />
        </Field>
        <Field label="Título da Hero (parte B — destacada)">
          <Input
            value={content.brand.heroTitleB}
            onChange={(e) => set("heroTitleB", e.target.value)}
          />
        </Field>
      </div>
      <Field label="Subtítulo (abaixo do título)">
        <Textarea
          rows={2}
          value={content.brand.heroSubtitle}
          onChange={(e) => set("heroSubtitle", e.target.value)}
        />
      </Field>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Texto do botão principal">
          <Input value={content.brand.heroCta} onChange={(e) => set("heroCta", e.target.value)} />
        </Field>
        <Field label="URL da imagem de fundo (Hero)" hint="Unsplash, Supabase Storage ou /images/...">
          <Input
            value={content.brand.heroImage}
            onChange={(e) => set("heroImage", e.target.value)}
          />
        </Field>
      </div>
    </Section>
  );
}

function ContactEditor({ content, setContent }: EditorProps) {
  const set = (k: keyof SiteContent["contact"], v: string) =>
    setContent((c) => ({ ...c, contact: { ...c.contact, [k]: v } }));
  return (
    <Section title="Contato" hint="Telefone, email, Instagram e endereço.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field
          label="WhatsApp (formato internacional, só números)"
          hint="Ex: 5516994586124 — começa com 55 (Brasil) + DDD + número"
        >
          <Input
            value={content.contact.whatsapp}
            onChange={(e) => set("whatsapp", e.target.value.replace(/\D/g, ""))}
          />
        </Field>
        <Field label="Telefone (formato visual)" hint="O que aparece escrito no site">
          <Input
            value={content.contact.phoneDisplay}
            onChange={(e) => set("phoneDisplay", e.target.value)}
          />
        </Field>
        <Field label="Email">
          <Input
            type="email"
            value={content.contact.email}
            onChange={(e) => set("email", e.target.value)}
          />
        </Field>
        <Field label="Instagram (só o @, sem arroba)" hint="Ex: mouralashstudio">
          <Input
            value={content.contact.instagram}
            onChange={(e) => set("instagram", e.target.value.replace(/^@/, ""))}
          />
        </Field>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Endereço — linha 1 (rua e número)">
          <Input
            value={content.contact.addressLine1}
            onChange={(e) => set("addressLine1", e.target.value)}
          />
        </Field>
        <Field label="Endereço — linha 2 (bairro, cidade, estado)">
          <Input
            value={content.contact.addressLine2}
            onChange={(e) => set("addressLine2", e.target.value)}
          />
        </Field>
        <Field label="CEP">
          <Input value={content.contact.cep} onChange={(e) => set("cep", e.target.value)} />
        </Field>
        <Field label="Resumo de horário (uma linha)" hint="Aparece na navbar e CTAs rápidos">
          <Input
            value={content.contact.scheduleSummary}
            onChange={(e) => set("scheduleSummary", e.target.value)}
          />
        </Field>
      </div>
    </Section>
  );
}

function ScheduleEditor({ content, setContent }: EditorProps) {
  const updateDay = (i: number, patch: Partial<ScheduleDay>) => {
    setContent((c) => {
      const next = c.contact.scheduleDetailed.map((d, idx) =>
        idx === i ? { ...d, ...patch } : d,
      );
      return { ...c, contact: { ...c.contact, scheduleDetailed: next } };
    });
  };
  return (
    <Section title="Horários detalhados" hint='Um horário por dia da semana. Para dia fechado, escreva "Fechado".'>
      <div className="space-y-2">
        {content.contact.scheduleDetailed.map((d, i) => (
          <div key={i} className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-2 items-center">
            <Input value={d.day} onChange={(e) => updateDay(i, { day: e.target.value })} />
            <Input
              value={d.hours}
              placeholder="9h às 19h ou Fechado"
              onChange={(e) => updateDay(i, { hours: e.target.value })}
            />
          </div>
        ))}
      </div>
    </Section>
  );
}

function AboutEditor({ content, setContent }: EditorProps) {
  const set = (k: keyof SiteContent["about"], v: string) =>
    setContent((c) => ({ ...c, about: { ...c.about, [k]: v } }));
  return (
    <Section title="Sobre o estúdio">
      <Field
        label="Título (suporta <em>texto</em> para itálico rose gold)"
        hint="Ex: Seu olhar é sua <em>assinatura</em>."
      >
        <Input value={content.about.headline} onChange={(e) => set("headline", e.target.value)} />
      </Field>
      <Field label="Parágrafo principal">
        <Textarea
          rows={3}
          value={content.about.paragraph1}
          onChange={(e) => set("paragraph1", e.target.value)}
        />
      </Field>
      <Field label="Parágrafo secundário">
        <Textarea
          rows={2}
          value={content.about.paragraph2}
          onChange={(e) => set("paragraph2", e.target.value)}
        />
      </Field>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Field label="Número de destaque">
          <Input value={content.about.stat} onChange={(e) => set("stat", e.target.value)} />
        </Field>
        <Field label="Legenda do número">
          <Input value={content.about.statLabel} onChange={(e) => set("statLabel", e.target.value)} />
        </Field>
        <Field label="URL da imagem do ambiente">
          <Input value={content.about.image} onChange={(e) => set("image", e.target.value)} />
        </Field>
      </div>
    </Section>
  );
}

function ServicesEditor({ content, setContent }: EditorProps) {
  const update = (i: number, patch: Partial<Service>) => {
    setContent((c) => ({
      ...c,
      services: c.services.map((s, idx) => (idx === i ? { ...s, ...patch } : s)),
    }));
  };
  const add = () =>
    setContent((c) => ({
      ...c,
      services: [
        ...c.services,
        { name: "Novo serviço", tagline: "", description: "", price: "A partir de R$", image: "" },
      ],
    }));
  const remove = (i: number) =>
    setContent((c) => ({ ...c, services: c.services.filter((_, idx) => idx !== i) }));

  return (
    <Section title="Serviços" hint="Nome, descrição, preço e imagem de cada serviço.">
      {content.services.map((s, i) => (
        <div key={i} className="border border-[#B76E79]/15 rounded-xl p-4 space-y-3 relative">
          <button
            onClick={() => remove(i)}
            aria-label="Remover serviço"
            className="absolute top-3 right-3 text-foreground/40 hover:text-red-500"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Field label="Nome">
              <Input value={s.name} onChange={(e) => update(i, { name: e.target.value })} />
            </Field>
            <Field label="Preço">
              <Input value={s.price} onChange={(e) => update(i, { price: e.target.value })} />
            </Field>
          </div>
          <Field label="Tagline (aparece no hover da imagem)">
            <Input value={s.tagline} onChange={(e) => update(i, { tagline: e.target.value })} />
          </Field>
          <Field label="Descrição">
            <Textarea
              rows={2}
              value={s.description}
              onChange={(e) => update(i, { description: e.target.value })}
            />
          </Field>
          <Field label="URL da imagem">
            <Input value={s.image} onChange={(e) => update(i, { image: e.target.value })} />
          </Field>
        </div>
      ))}
      <Button variant="outline" onClick={add} className="w-full">
        <Plus className="w-4 h-4 mr-2" /> Adicionar serviço
      </Button>
    </Section>
  );
}

function GalleryEditor({ content, setContent }: EditorProps) {
  const update = (i: number, patch: Partial<GalleryImage>) => {
    setContent((c) => ({
      ...c,
      gallery: c.gallery.map((g, idx) => (idx === i ? { ...g, ...patch } : g)),
    }));
  };
  const add = () =>
    setContent((c) => ({ ...c, gallery: [...c.gallery, { src: "", alt: "Nova foto" }] }));
  const remove = (i: number) =>
    setContent((c) => ({ ...c, gallery: c.gallery.filter((_, idx) => idx !== i) }));

  return (
    <Section
      title="Galeria"
      hint="Fotos que aparecem na seção 'Olhares que já brilharam aqui'. Marque 2 como destaque para o grid ficar mais bonito."
    >
      {content.gallery.map((g, i) => (
        <div
          key={i}
          className="border border-[#B76E79]/15 rounded-xl p-4 grid grid-cols-1 md:grid-cols-[100px_1fr_auto] gap-3 items-center"
        >
          <div className="aspect-square bg-[#FDF2F0] rounded-lg overflow-hidden">
            {g.src ? (
              <img src={g.src} alt={g.alt} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-foreground/30">
                sem imagem
              </div>
            )}
          </div>
          <div className="space-y-2">
            <Input
              placeholder="URL da imagem"
              value={g.src}
              onChange={(e) => update(i, { src: e.target.value })}
            />
            <Input
              placeholder="Descrição (para acessibilidade)"
              value={g.alt}
              onChange={(e) => update(i, { alt: e.target.value })}
            />
            <label className="flex items-center gap-2 text-xs text-foreground/60">
              <input
                type="checkbox"
                checked={g.span === "row-span-2"}
                onChange={(e) =>
                  update(i, { span: e.target.checked ? "row-span-2" : "" })
                }
              />
              Destaque (ocupa 2 linhas no grid)
            </label>
          </div>
          <button
            onClick={() => remove(i)}
            aria-label="Remover foto"
            className="text-foreground/40 hover:text-red-500 self-start p-2"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ))}
      <Button variant="outline" onClick={add} className="w-full">
        <Plus className="w-4 h-4 mr-2" /> Adicionar foto
      </Button>
    </Section>
  );
}

function TestimonialsEditor({ content, setContent }: EditorProps) {
  const update = (i: number, patch: Partial<Testimonial>) => {
    setContent((c) => ({
      ...c,
      testimonials: c.testimonials.map((t, idx) => (idx === i ? { ...t, ...patch } : t)),
    }));
  };
  const add = () =>
    setContent((c) => ({
      ...c,
      testimonials: [...c.testimonials, { name: "Nova cliente", quote: "", stars: 5, initials: "" }],
    }));
  const remove = (i: number) =>
    setContent((c) => ({ ...c, testimonials: c.testimonials.filter((_, idx) => idx !== i) }));

  return (
    <Section title="Depoimentos">
      {content.testimonials.map((t, i) => (
        <div key={i} className="border border-[#B76E79]/15 rounded-xl p-4 space-y-3 relative">
          <button
            onClick={() => remove(i)}
            aria-label="Remover depoimento"
            className="absolute top-3 right-3 text-foreground/40 hover:text-red-500"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_120px_100px] gap-3">
            <Field label="Nome da cliente">
              <Input value={t.name} onChange={(e) => update(i, { name: e.target.value })} />
            </Field>
            <Field label="Iniciais">
              <Input
                maxLength={3}
                value={t.initials}
                onChange={(e) => update(i, { initials: e.target.value.toUpperCase() })}
              />
            </Field>
            <Field label="Estrelas">
              <Input
                type="number"
                min={1}
                max={5}
                value={t.stars}
                onChange={(e) => update(i, { stars: Math.max(1, Math.min(5, +e.target.value)) })}
              />
            </Field>
          </div>
          <Field label="Depoimento">
            <Textarea
              rows={3}
              value={t.quote}
              onChange={(e) => update(i, { quote: e.target.value })}
            />
          </Field>
        </div>
      ))}
      <Button variant="outline" onClick={add} className="w-full">
        <Plus className="w-4 h-4 mr-2" /> Adicionar depoimento
      </Button>
    </Section>
  );
}

function FaqEditor({ content, setContent }: EditorProps) {
  const update = (i: number, patch: Partial<FaqItem>) => {
    setContent((c) => ({
      ...c,
      faq: c.faq.map((f, idx) => (idx === i ? { ...f, ...patch } : f)),
    }));
  };
  const add = () =>
    setContent((c) => ({ ...c, faq: [...c.faq, { question: "Nova pergunta?", answer: "" }] }));
  const remove = (i: number) =>
    setContent((c) => ({ ...c, faq: c.faq.filter((_, idx) => idx !== i) }));

  return (
    <Section title="Perguntas Frequentes">
      {content.faq.map((f, i) => (
        <div key={i} className="border border-[#B76E79]/15 rounded-xl p-4 space-y-3 relative">
          <button
            onClick={() => remove(i)}
            aria-label="Remover pergunta"
            className="absolute top-3 right-3 text-foreground/40 hover:text-red-500"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <Field label="Pergunta">
            <Input
              value={f.question}
              onChange={(e) => update(i, { question: e.target.value })}
            />
          </Field>
          <Field label="Resposta">
            <Textarea
              rows={3}
              value={f.answer}
              onChange={(e) => update(i, { answer: e.target.value })}
            />
          </Field>
        </div>
      ))}
      <Button variant="outline" onClick={add} className="w-full">
        <Plus className="w-4 h-4 mr-2" /> Adicionar pergunta
      </Button>
    </Section>
  );
}

