import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class VideoService {
  private api = 'http://localhost:8080/videos';

  constructor(private http: HttpClient) {}

  getStreamUrl(): string {
    return `${this.api}/stream/full`;
  }

  upload(selectedFile: File, title: string) {
    const form = new FormData();
    form.append('video', selectedFile);
    form.append('title', title);
    return this.http.post(`${this.api}/upload`, form);
  }

  getAllVideos() {
    return this.http.get<any[]>(`${this.api}/stream/allvideos`);
  }
}
