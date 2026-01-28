import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { FlowerService, Flower as ApiFlower } from '../../services/flower.service';

interface Flower {
  id: number;
  name: string;
  price: number;
  category: string;
  shortDescription: string;
  image_url?: string;
}

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
})
export class CatalogComponent implements OnInit, OnDestroy {
  searchTerm = '';
  selectedCategory = 'all';
  isLoading = false;
  error: string | null = null;

  flowers: Flower[] = [];
  private destroy$ = new Subject<void>();

  constructor(private flowerService: FlowerService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadFlowers();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadFlowers(): void {
    this.isLoading = true;
    this.error = null;

    this.flowerService.getFlowers()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (items: ApiFlower[]) => {
          this.flowers = items.map(i => ({
            id: i.id,
            name: i.name,
            price: Number(i.price),
            category: i.flower_type || (i.category && i.category.name) || 'unknown',
            shortDescription: (i.description || '').slice(0, 120),
            image_url: i.image_url,
          }));
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: (err) => {
          console.error('Error loading flowers:', err);
          this.error = 'Failed to load flowers. Please try again.';
          this.isLoading = false;
          this.cdr.markForCheck();
        }
      });
  }

  get filteredFlowers(): Flower[] {
    const term = this.searchTerm.toLowerCase();

    return this.flowers.filter(flower => {
      const matchesCategory =
        this.selectedCategory === 'all' || flower.category === this.selectedCategory;

      const matchesSearch =
        flower.name.toLowerCase().includes(term) ||
        flower.shortDescription.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }
}
