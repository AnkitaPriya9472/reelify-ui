import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import Hls from 'hls.js';

@Component({
  selector: 'app-player',
  imports: [],
  templateUrl: './player.html',
  styleUrl: './player.css',
})
export class Player implements OnInit {

  private hls: Hls | null = null;
  @ViewChild('videoPlayer', { static: true }) videoRef!: ElementRef;
//looks for #videoPlayer in html - @ViewChild grabs an HTML element from the template and gives it to the TypeScript class to use.
//static = true - don't wait, grab immediately when component loads
//videoRef = videoPlayer in TS
//ElementRef — the type, means "a reference to an HTML element"
//! — tells TypeScript "trust me this will never be null"

  ngOnInit() {
    const video = this.videoRef.nativeElement;
    const playlistUrl = 'http://localhost:8080/videos/stream/playlist';

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(playlistUrl);
      hls.attachMedia(video);
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = playlistUrl;
    }
  }
}

// player.html has → #videoPlayer tag on <video>
//                         ↓
// @ViewChild finds it → stores in videoRef
//                         ↓
// videoRef.nativeElement → actual <video> HTML element
//                         ↓
// hls.attachMedia(video) → hls.js controls it
