import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { MaterialModule } from '../material.module';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss'],
  imports: [MaterialModule, RouterModule],
  standalone: true
})
export class ToolbarComponent implements OnInit {
  @Input() title: string = '';
  @ViewChild('searchbar') searchbar: ElementRef = new ElementRef('');
  searchText = '';

  toggleSearch: boolean = false;

  constructor(private authService: AuthService,
    private router: Router) { }

  ngOnInit() { }
  openSearch() {
    this.toggleSearch = true;
    this.searchbar.nativeElement.focus();
  }
  searchClose() {
    this.searchText = '';
    this.toggleSearch = false;
  }

  logout() {
    this.authService.logout().subscribe((resp: any) => {
      console.log(resp)
      this.router.navigate(["login"]);

    })
  }
}
