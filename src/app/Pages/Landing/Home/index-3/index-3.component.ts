import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';

import { NgSelectModule } from '@ng-select/ng-select';
import AOS from 'aos';
import { Navbar3Component } from '../../../../layout/navbar-3/navbar-3.component';
import { Footer2Component } from '../../../../layout/footer-2/footer-2.component';
import { SwiperService } from '../../../../service/swiper.service';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-index-3',
    imports: [Navbar3Component, Footer2Component, CommonModule, RouterLink, NgSelectModule,FormsModule],
    templateUrl: './index-3.component.html',
     styleUrls: ['./index-3.component.scss']
})
export class Index3Component {

  startDate: string | null = null;
  endDate: string | null = null;
  city: string | null = null;
  numPer: number = 1;


  onCityChange(event: any) {
  this.city = event.label;
}

   get minEndDate(): string | null {
    if (!this.startDate) return null;
    const start = new Date(this.startDate);
    start.setDate(start.getDate() + 1);
    return start.toISOString().split('T')[0];
  }

  submitSearch(){
    alert(`${this.city}  ${this.startDate}  ${this.endDate} ${this.numPer}`)
  }
 

feedbacks = [
  { 
    name: 'Rashed Kabir', 
    location: 'Berlin, Deutschland', 
    image: 'assets/images/media/img_01.jpg', 
    message: '"Schneller und freundlicher Service, perfekt begleitet. Vollständig zufrieden mit unserem Caravan. Vielen Dank!"', 
    stars: [1, 1, 1, 1, 1], 
    icon: 'assets/images/icon/icon_29.svg' 
  },

  
  { 
    name: 'Jannat Ferdu', 
    location: 'München, Deutschland', 
    image: 'assets/images/media/img_02.jpg', 
    message: '"Wir haben unseren Traum-Caravan gefunden. Hervorragender Service. Vielen Dank!"', 
    stars: [1, 1, 1, 1, 1], 
    icon: 'assets/images/icon/icon_29.svg' 
  },
  { 
    name: 'Jubayer Hasan', 
    location: 'Hamburg, Deutschland', 
    image: 'assets/images/media/img_03.jpg', 
    message: '"Effizienter und freundlicher Service, perfekte Begleitung. Sehr zufrieden mit unserem neuen Caravan!"', 
    stars: [1, 1, 1, 1, 1], 
    icon: 'assets/images/icon/icon_29.svg' 
  },
  { 
    name: 'Anna Müller', 
    location: 'Frankfurt, Deutschland', 
    image: 'assets/images/media/img_04.jpg', 
    message: '"Wir haben unseren Traum-Caravan schnell gefunden. Toller Service und unkomplizierte Buchung!"', 
    stars: [1, 1, 1, 1, 1], 
    icon: 'assets/images/icon/icon_29.svg' 
  },

  
];


mapPins = [
  { 
    country: 'Deutschland', 
    address: 'Campingplatz 12, Berlin', 
  },
  { 
    country: 'Deutschland', 
    address: 'Wanderweg 5, München', 
  },
  { 
    country: 'Deutschland', 
    address: 'Bergstraße 8, Hamburg', 
  },
];


countryLists = [
  { 
    title: 'Deutschland', 
    countries: ['Berlin', 'München', 'Hamburg', 'Frankfurt', 'Stuttgart', 'Köln', 'Düsseldorf', 'Dresden', 'Leipzig', 'Nürnberg'] 
  },
];


  logoImages = [
    'assets/images/logo/logo.png', 'assets/images/logo/p_logo_08.png', 'assets/images/logo/p_logo_09.png',
    'assets/images/logo/p_logo_10.png', 'assets/images/logo/p_logo_11.png', 'assets/images/logo/p_logo_12.png',
  ];

  
features = [
  { 
    icon: 'assets/images/icon/icon_26.svg', 
    title: 'Caravan-Versicherung', 
    description: 'Sorgenfrei reisen mit unserem umfassenden Versicherungsschutz für Ihren Caravan.' 
  },
  { 
    icon: 'assets/images/icon/icon_27.svg', 
    title: 'Einfache Bezahlung', 
    description: 'Flexible Zahlungsoptionen, damit Sie schnell und unkompliziert buchen können.' 
  },
  { 
    icon: 'assets/images/icon/icon_28.svg', 
    title: 'Schneller Buchungsprozess', 
    description: 'Finden, buchen und starten Sie Ihr Caravan-Abenteuer in wenigen Minuten.' 
  },
];


marqueeText = 'Berlin . München . Hamburg . Frankfurt . Stuttgart . Köln . Düsseldorf . Dresden . Leipzig . Nürnberg .';

options = [
  { value: '1', label: 'Berlin' },
  { value: '2', label: 'Hamburg' },
  { value: '3', label: 'München' },
  { value: '4', label: 'Köln' },
  { value: '5', label: 'Frankfurt am Main' },
  { value: '6', label: 'Stuttgart' },
  { value: '7', label: 'Düsseldorf' },
  { value: '8', label: 'Dortmund' },
  { value: '9', label: 'Essen' },
  { value: '10', label: 'Leipzig' },
  { value: '11', label: 'Bremen' },
  { value: '12', label: 'Dresden' },
  { value: '13', label: 'Hannover' },
  { value: '14', label: 'Nürnberg' },
  { value: '15', label: 'Bochum' },
  { value: '16', label: 'Wuppertal' },
  { value: '17', label: 'Bielefeld' },
  { value: '18', label: 'Bonn' },
  { value: '19', label: 'Münster' },
  { value: '20', label: 'Karlsruhe' },
];



  constructor(@Inject(PLATFORM_ID) private platformId: Object, private swiperService: SwiperService) { }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) AOS.init({ duration: 800, easing: 'ease', once: true });
  }

  ngAfterViewInit(): void {
    this.swiperService.initSwiper('.swiper-container', 1, 20, 3000, 1, 2, 3);
  }

}
