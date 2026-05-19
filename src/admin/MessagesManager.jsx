import { MessageSquareText, Trash2 } from 'lucide-react'
import playClickSound from '../utils/playClickSound'

function formatDate(value) {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(value))
  } catch {
    return value
  }
}

export default function MessagesManager({ messages, onChange }) {
  function handleDelete(id) {
    playClickSound()
    onChange(messages.filter((message) => message.id !== id))
  }

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-black text-brand-navy">İletişim Mesajları</h1>
        <p className="mt-2 text-sm text-slate-600">İletişim formundan gelen mesajları görüntüleyin ve silin.</p>
      </div>

      {!messages.length && (
        <div className="rounded-lg border border-dashed border-slate-200 bg-white p-8 text-center text-slate-500">
          Henüz gelen mesaj yok.
        </div>
      )}

      <div className="grid gap-4">
        {messages.map((message) => (
          <article key={message.id} className="rounded-lg border border-slate-100 bg-white p-5 shadow-soft">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-mint text-brand-blue">
                  <MessageSquareText className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-extrabold text-brand-navy">{message.name}</h2>
                  <p className="mt-1 text-sm font-semibold text-slate-500">{message.phone}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-700">{message.message}</p>
                  <time className="mt-3 block text-xs font-semibold text-slate-400">
                    {formatDate(message.createdAt)}
                  </time>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(message.id)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-100 px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Sil
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
