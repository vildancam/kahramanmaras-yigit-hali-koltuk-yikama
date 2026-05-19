const SOUND_URL = '/assets/sounds/click.mp3'

export default function playClickSound() {
  try {
    const audio = new Audio(SOUND_URL)
    audio.volume = 0.12
    audio.currentTime = 0
    audio.play().catch(() => {})
  } catch {
    // Ses dosyası yoksa veya tarayıcı engellerse uygulama sessizce devam eder.
  }
}
