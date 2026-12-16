import { Component } from '@angular/core';
import { studio } from '../../data/studio';
@Component({selector:'app-reviews',templateUrl:'./reviews.html'})
export class Reviews { protected readonly reviews=studio.reviews.filter(r=>studio.demo||!r.example); protected readonly demo=studio.demo; }
