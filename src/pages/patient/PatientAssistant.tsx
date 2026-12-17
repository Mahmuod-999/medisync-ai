import { AIChat, buildPatientResponse } from '../../components/AIChat';
import { PageHeader } from '../../components/ui';
import type { ChatMessage } from '../../types';

const welcome: ChatMessage[] = [
  {
    id: 'm-0',
    from: 'ai',
    text: "[DEMO] Hi Sarah, I'm your MediSync assistant. I can summarize your symptom logs, point you to your documents, or walk you through booking a visit. Remember: my replies are scripted demo examples, never medical advice.",
    time: '9:00 AM',
  },
];

export function PatientAssistant() {
  return (
    <>
      <PageHeader
        title="AI Assistant"
        subtitle="An interactive demo assistant with clearly simulated responses."
      />
      <div className="max-w-3xl">
        <AIChat
          title="MediSync Health Assistant"
          subtitle="Scripted demo responses · Not a medical service"
          initialMessages={welcome}
          suggestions={[
            'How do I book an appointment?',
            'What documents do I have on file?',
            'Explain my medications',
          ]}
          respondTo={buildPatientResponse}
        />
      </div>
    </>
  );
}
