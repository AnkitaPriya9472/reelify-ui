import { Routes } from '@angular/router';
import { Player } from './player/player.component';
import { Upload } from './upload/upload.component';

export const routes: Routes = [
    { path: '', redirectTo: 'upload', pathMatch: 'full' },
    { path: 'upload', component: Upload },
    { path: 'player', component: Player }
];
