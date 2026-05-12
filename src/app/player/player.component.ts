import { Component, ElementRef, OnInit, OnDestroy, ViewChild } from '@angular/core';
import Hls from 'hls.js';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { VideoService } from '../video.service';

@Component({
  selector: 'app-player',
  imports: [MatCardModule, MatButtonModule, CommonModule],
  templateUrl: './player.component.html',
  styleUrl: './player.component.css',
})
export class Player implements OnInit, OnDestroy {

  private hls: Hls | null = null;
  @ViewChild('videoPlayer', { static: true }) videoRef!: ElementRef;

  videos: any[] = [];
  selectedVideo: any = null;

  constructor(private videoService: VideoService) {}

  ngOnInit() {
    this.videoService.getAllVideos().subscribe({
      next: (data) => { this.videos = data; },
      error: (err) => { console.error('Failed to load videos', err); }
    });
  }

  playVideo(video: any) {
    this.selectedVideo = video;
    const playlistUrl = `http://localhost:8080/videos/stream/${video.videoId}/playlist`;
    const videoEl = this.videoRef.nativeElement;

    if (this.hls) {
      this.hls.destroy();
      this.hls = null;
    }

    if (Hls.isSupported()) {
      this.hls = new Hls();
      this.hls.loadSource(playlistUrl);
      this.hls.attachMedia(videoEl);
      this.hls.on(Hls.Events.MANIFEST_PARSED, () => { videoEl.play(); });
    } else if (videoEl.canPlayType('application/vnd.apple.mpegurl')) {
      videoEl.src = playlistUrl;
      videoEl.play();
    }
  }

  ngOnDestroy() {
    if (this.hls) { this.hls.destroy(); }
  }
}