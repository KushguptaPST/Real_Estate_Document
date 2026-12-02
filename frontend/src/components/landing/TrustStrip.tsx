import {
  Calendar,
  FileText,
  Globe,
  MessageSquare,
  PhoneCall,
  Send,
  ShieldCheck,
} from 'lucide-react';

const TOOLS = [
  { name: 'Phone Calls', icon: PhoneCall },
  { name: 'WhatsApp Business', icon: MessageSquare },
  { name: 'Website Chat', icon: Globe },
  { name: 'Telegram', icon: Send },
  { name: 'Google Calendar', icon: Calendar },
  { name: 'PDF Contracts', icon: FileText },
  { name: 'Deal History', icon: ShieldCheck },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Supported tools"
      className="py-10 px-5 sm:px-8 bg-white border-b border-zinc-100"
    >
      <div className="max-w-5xl mx-auto text-center space-y-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
          Works seamlessly with the tools your team already uses
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {TOOLS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600"
              >
                <Icon className="h-4 w-4 text-zinc-400" />
                <span>{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
