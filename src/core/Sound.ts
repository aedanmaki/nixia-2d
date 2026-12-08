import { Base } from "./Base";

export class Sound extends Base {
    public isPlaying: boolean = false;
    private audioElement: HTMLAudioElement;

    constructor(src: string) {
        super();

        this.audioElement = new Audio(src);

        window.app.on('body_clicked', () => {
            if (this.isPlaying && (this.audioElement.paused)) {
                this.audioElement.play();
            }
        });
    }

    play() {
        this.isPlaying = true;
    }

    pause() {
        this.isPlaying = false;
    }
}