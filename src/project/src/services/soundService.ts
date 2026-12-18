type SoundKey = string;

function createSoundService() {
    const sounds = new Map<SoundKey, HTMLAudioElement>();
    let unlocked = false;

    function register(key: SoundKey, src: string) {
        const audio = new Audio(src);
        audio.preload = 'auto';
        sounds.set(key, audio);
    }

    function unlock() {
        if (unlocked) return;
        sounds.forEach((audio) => {
            audio.volume = 0;
            audio
                .play()
                .then(() => {
                    audio.pause();
                    audio.currentTime = 0;
                    audio.volume = 1;
                })
                .catch(() => {});
        });
        unlocked = true;
    }

    function play(key: SoundKey) {
        const base = sounds.get(key);
        if (!base) {
            console.warn(`Sonido "${key}" no está registrado`);
            return;
        }
        const instance = base.cloneNode() as HTMLAudioElement;
        instance.volume = 1;
        instance.play().catch((err) => {
            console.warn(`No se pudo reproducir "${key}"`, err);
        });
    }

    return { register, unlock, play };
}

export const soundService = createSoundService();

soundService.register('notification', '/sounds/notificacion.mp3');
