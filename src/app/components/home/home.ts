import { Component, inject, computed, signal } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BuzzService } from '../../services/buzz.service';
import { Quiz, Article } from '../../data/buzz-data';

type FeedItem = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  type: 'quiz' | 'article';
  author: string;
  createdAt: string;
  totalReactions: number;
  quizType?: 'personality' | 'trivia';
};

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  private route = inject(ActivatedRoute);
  buzzService = inject(BuzzService);

  // Combine quizzes and articles into a single stream of items
  private feedItems = computed<FeedItem[]>(() => {
    const quizzes = this.buzzService.getQuizzes()();
    const articles = this.buzzService.getArticles()();

    const quizItems: FeedItem[] = quizzes.map(q => ({
      id: q.id,
      title: q.title,
      description: q.description,
      imageUrl: q.imageUrl,
      category: q.category,
      type: 'quiz',
      quizType: q.type,
      author: q.author,
      createdAt: q.createdAt,
      totalReactions: q.questions.length * 20 // Mock reaction score for quizzes
    }));

    const articleItems: FeedItem[] = articles.map(a => {
      const totalReactions = Object.values(a.reactions).reduce((sum, val) => sum + val, 0);
      return {
        id: a.id,
        title: a.title,
        description: a.description,
        imageUrl: a.imageUrl,
        category: a.category,
        type: 'article',
        author: a.author,
        createdAt: a.createdAt,
        totalReactions
      };
    });

    // Merge and show newest/hottest first
    return [...quizItems, ...articleItems];
  });

  // Current category filter based on query params or active tabs
  activeFilter = signal<string>('all');

  constructor() {
    // Watch query parameters for filters (?filter=quizzes)
    this.route.queryParams.subscribe(params => {
      const filter = params['filter'];
      if (filter === 'quizzes') {
        this.activeFilter.set('quizzes');
      } else if (filter === 'listicles') {
        this.activeFilter.set('listicles');
      } else {
        this.activeFilter.set('all');
      }
    });
  }

  // Filtered items based on category tabs and search queries
  filteredItems = computed(() => {
    let items = this.feedItems();
    const filter = this.activeFilter();
    const query = this.buzzService.searchQuery().toLowerCase().trim();

    // 1. Filter by category
    if (filter === 'quizzes') {
      items = items.filter(i => i.type === 'quiz');
    } else if (filter === 'listicles') {
      items = items.filter(i => i.type === 'article');
    }

    // 2. Filter by search query
    if (query) {
      items = items.filter(
        i => 
          i.title.toLowerCase().includes(query) || 
          i.description.toLowerCase().includes(query) || 
          i.category.toLowerCase().includes(query) ||
          i.author.toLowerCase().includes(query)
      );
    }

    return items;
  });

  // Hero Featured Item (highest total reactions or trending first)
  featuredItem = computed(() => {
    const items = this.feedItems();
    return items.length > 0 ? items[0] : null;
  });

  // Hot quizzes for sidebar ranking
  hotQuizzes = computed(() => {
    const quizzes = this.feedItems().filter(i => i.type === 'quiz');
    return quizzes.slice(0, 4);
  });

  setFilter(filter: string) {
    this.activeFilter.set(filter);
  }
}

