import { Workflow } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { BpmnProcess } from '@/components/bpmn/BpmnProcess';
import { ArtifactsSection } from '@/components/ArtifactsSection';
import { useLang } from '@/context/useLang';

export function ProcessPage() {
  const { t } = useLang();

  return (
    <div className="pb-20 pt-24">
      <section className="container-page">
        <Reveal>
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary">
            <Workflow className="h-4 w-4" /> {t('bpmn.eyebrow')}
          </div>
          <h1 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">
            {t('bpmn.title.1')} <span className="gradient-text text-glow">{t('bpmn.title.hl')}</span>{' '}
            {t('bpmn.title.2')}
          </h1>
          <p className="mt-5 max-w-3xl text-pretty text-lg leading-relaxed text-muted">{t('bpmn.lead')}</p>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-6 sm:mt-8">
            <BpmnProcess />
          </div>
        </Reveal>
      </section>

      <ArtifactsSection />
    </div>
  );
}
