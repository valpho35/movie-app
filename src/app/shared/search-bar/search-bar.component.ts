import { Component, Output, EventEmitter, HostListener } from '@angular/core';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss']
})
export class SearchBarComponent {
  searchQuery: string = '';
  isFocused: boolean = false;
  showHint: boolean = true;
  
  @Output() search = new EventEmitter<string>();
  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.search-container')) {
      this.showHint = false;
    }
  }
  
  onSearch() {
    this.search.emit(this.searchQuery);
  }
  
  onFocus() {
    this.isFocused = true;
    this.showHint = true;
  }
  
  onBlur() {
    this.isFocused = false;
    setTimeout(() => {
      if (!this.isFocused) {
        this.showHint = false;
      }
    }, 300);
  }
  
  clearSearch() {
    this.searchQuery = '';
    this.search.emit('');
    setTimeout(() => {
      const input = document.querySelector('.search-input') as HTMLInputElement;
      if (input) input.focus();
    }, 10);
  }
}