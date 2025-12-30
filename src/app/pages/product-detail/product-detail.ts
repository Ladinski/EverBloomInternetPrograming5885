import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FlowerService, Flower as ApiFlower } from '../../services/flower.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetailComponent implements OnInit {
  flower: ApiFlower | null = null;

  constructor(private route: ActivatedRoute, private flowerService: FlowerService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.flowerService.getFlower(id).subscribe({
        next: (f) => {
          this.flower = f;
          this.cdr.markForCheck();
        },
        error: (err) => {
          console.error('ProductDetail: API error:', err);
        }
      });
    }
  }
}
