import { Routes } from '@angular/router';
import { Player } from './player/player';
import { Upload } from './upload/upload';

export const routes: Routes = [
    {path: 'player', component: Player},
    {path: 'upload', component: Upload}
];
// angular.json          app.routes.ts
// port: 4200      +     path: 'player'
//     ↓                     ↓
// http://localhost:4200/player