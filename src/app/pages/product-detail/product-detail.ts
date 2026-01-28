import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Subject } from 'rxjs';
import { switchMap, takeUntil } from 'rxjs/operators';
import { FlowerService, Flower as ApiFlower } from '../../services/flower.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetailComponent implements OnInit, OnDestroy {
  flower: ApiFlower | null = null;
  isLoading = false;
  error: string | null = null;
  private destroy$ = new Subject<void>();

  constructor(private route: ActivatedRoute, private flowerService: FlowerService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.isLoading = true;
    this.error = null;

    this.route.params.pipe(
      takeUntil(this.destroy$),
      switchMap(params => {
        const id = Number(params['id']);
        if (!id) {
          throw new Error('Invalid flower ID');
        }
        return this.flowerService.getFlower(id);
      })
    ).subscribe({
      next: (f) => {
        this.flower = f;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('ProductDetail: API error:', err);
        this.error = 'Failed to load flower details. Please try again.';
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
