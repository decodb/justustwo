import { Component, computed, HostListener, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-media',
  imports: [RouterLink],
  templateUrl: './media.component.html',
  styleUrl: './media.component.scss'
})
export class MediaComponent {
  readonly photos = [
    { src: 'image1.jpg', caption: '{ favourite picture. ❤️ }' },
    { src: 'image2.jpg', caption: '{ our first date, two days after meeting. 🥹 }' },
    { src: 'image3.jpg', caption: '{ i love her toes. 🤭 }' },
    { src: 'image4.jpg', caption: '{ barca lost here. 😂 }' },
    { src: 'image5.jpg', caption: '{ made her a Sundowns fan. 💛 }' },
    { src: 'image6.jpg', caption: '{ my jerseys look better on her. 🥰 }' },
    { src: 'image7.jpg', caption: '{ even sleeps in them. 😂 }' },
    { src: 'image8.jpg', caption: '{ tennis date. 🎾 }' },
    { src: 'image9.jpg', caption: '{ i love buying her flowers. 💐 }' },
    { src: 'image10.jpg', caption: '{ just us two. ❤️ }' },
    { src: 'image22.jpg', caption: '{ yeah. }' },
    { src: 'image11.jpg', caption: '{ found that combo weird. 🍓🍫 }' },
    { src: 'image21.jpg', caption: '{ more of us. ❤️ }' },
    { src: 'image12.jpg', caption: '{ i love her cooking. 😋 }' },
    { src: 'image13.jpg', caption: '{ more of her food. 🥰 }' },
    { src: 'image14.jpg', caption: '{ disturbing my gaming time. 🎮🤭 }' },
    { src: 'image15.jpg', caption: '{ still love her toes. 😂❤️ }' },
    { src: 'image16.jpg', caption: '{ my pretty girl. 😍 }' },
    { src: 'image17.jpg', caption: '{ she got me into drawing. 🎨 }' },
    { src: 'image18.jpg', caption: '{ bedtime is 22:00 with her. 💤 }' },
    { src: 'image19.jpg', caption: '{ 06:20, still beautiful. ☀️❤️ }' },
    { src: 'image20.jpg', caption: '{ 05:17, still beautiful. 🌅🥹 }' },
  ].map((photo) => ({
    ...photo,
    src: `assets/images/${photo.src}`,
  }));
  readonly total = this.photos.length;
 
  readonly index = signal(0);
  readonly dragX = signal(0);
  readonly dragging = signal(false);
 
  readonly isFirst = computed(() => this.index() === 0);
  readonly isLast = computed(() => this.index() === this.total - 1);
 
  private startX = 0;
 
  next(): void {
    if (!this.isLast()) this.index.update((i) => i + 1);
  }
 
  prev(): void {
    if (!this.isFirst()) this.index.update((i) => i - 1);
  }
 
  // ---- swipe / drag ----
  onDown(e: PointerEvent): void {
    this.dragging.set(true);
    this.startX = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }
 
  onMove(e: PointerEvent): void {
    if (this.dragging()) this.dragX.set(e.clientX - this.startX);
  }
 
  onUp(): void {
    if (!this.dragging()) return;
    const dx = this.dragX();
    this.dragging.set(false);
    this.dragX.set(0);
    if (dx < -60) this.next();
    else if (dx > 60) this.prev();
  }
 
  @HostListener('window:keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    if (e.key === 'ArrowRight') this.next();
    if (e.key === 'ArrowLeft') this.prev();
  }
 
  // ---- stack position of each card, relative to the current one ----
  cardStyle(i: number): Record<string, string> {
    const offset = i - this.index();
    const rot = ((i * 37) % 9) - 4; // stable "messy pile" tilt between -4 and 4 degrees
 
    if (offset < 0) {
      // already seen: thrown off to the left
      return { transform: 'translateX(-140%) rotate(-20deg)', opacity: '0', zIndex: `${i}`, pointerEvents: 'none' };
    }
    if (offset === 0) {
      const dx = this.dragX();
      return { transform: `translateX(${dx}px) rotate(${dx * 0.06}deg)`, opacity: '1', zIndex: '100' };
    }
    if (offset > 3) {
      return { transform: 'translateY(40px) scale(0.85)', opacity: '0', zIndex: '0', pointerEvents: 'none' };
    }
    return {
      transform: `translate(${rot * 3}px, ${offset * 12}px) scale(${1 - offset * 0.04}) rotate(${rot}deg)`,
      opacity: '1',
      zIndex: `${100 - offset}`,
      pointerEvents: 'none',
    };
  }
}
