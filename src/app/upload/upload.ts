import { Component } from '@angular/core';
import { CommonModule } from "@angular/common";
import { Video } from '../video';

@Component({
  selector: 'app-upload',
  imports: [CommonModule],
  templateUrl: './upload.html',
  styleUrl: './upload.css',
})
export class Upload {

  title: string = "";
  selectedFile: File | null = null;
  uploading: boolean = false;
  uploadDone: boolean = false;
  currentFact: string = "";
  private intervalId: any = null;

  private facts: string[] = [
    "YouTube was founded in 2005 — the first video uploaded was just 19 seconds long.",
    "Netflix runs 15,000+ video encoding jobs every single day.",
    "YouTube processes 500 hours of video every minute uploaded by users.",
    "The first online video stream was in 1993 — a band called Severe Tire Damage.",
    "Apple invented HLS (HTTP Live Streaming) in 2009 — the same tech powering Reelify!",
    "A 4K movie on Netflix is split into thousands of tiny chunks before streaming.",
    "Amazon Prime Video uses AI to automatically pick the best video quality for you.",
    "The first YouTube video was uploaded on April 23, 2005 — titled 'Me at the zoo'.",
    "Video accounts for 82% of all internet traffic worldwide.",
    "MinIO — the storage you are using — can handle 325 GiB/s read speed."
  ];

  constructor(private videoService: Video) {}

  private startFacts() {
    // show first fact immediately
    this.currentFact = this.facts[Math.floor(Math.random() * this.facts.length)];

    // rotate every 4 seconds
    this.intervalId = setInterval(() => {
      this.currentFact = this.facts[Math.floor(Math.random() * this.facts.length)];
    }, 4000);
  }

  private stopFacts() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  uploadVideo() {
    if (!this.selectedFile || !this.title) {
      return;
    }
    this.uploading = true;
    this.uploadDone = false;
    this.startFacts();

    this.videoService.upload(this.selectedFile, this.title).subscribe({
      next: () => {
        this.uploading = false;
        this.uploadDone = true;
        this.stopFacts();
      },
      error: (err) => {
        this.uploading = false;
        this.stopFacts();
        console.error("video not uploaded", err);
      }
    });
  }

  onTitleChange(event: any) {
    this.title = event.target.value;
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }
}
