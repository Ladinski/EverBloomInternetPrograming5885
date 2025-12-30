import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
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
export class CatalogComponent implements OnInit {
  searchTerm = '';
  selectedCategory = 'all';

  flowers: Flower[] = [];

  constructor(private flowerService: FlowerService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadFlowers();
  }

  loadFlowers(): void {
    this.flowerService.getFlowers().subscribe((items: ApiFlower[]) => {
      this.flowers = items.map(i => ({
        id: i.id,
        name: i.name,
        price: Number(i.price),
        category: i.flower_type || (i.category && i.category.name) || 'unknown',
        shortDescription: (i.description || '').slice(0, 120),
        image_url: i.image_url,
      }));
      this.cdr.markForCheck();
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
