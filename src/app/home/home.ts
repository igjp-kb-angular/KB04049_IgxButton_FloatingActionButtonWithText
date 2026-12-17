import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IgxButtonDirective } from '@infragistics/igniteui-angular/directives';
import { IgxIconComponent } from '@infragistics/igniteui-angular/icon';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxButtonDirective, IgxIconComponent],
})
export class Home {}
