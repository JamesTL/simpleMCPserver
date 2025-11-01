# Angular Components Reference

A searchable list of 10 made-up Angular components, each with a selector, up to three input variables, and a description.

---

## 1. `UserProfileCard`
**Selector:** `app-user-profile-card`
**Inputs:**
- `userId: string`
- `showDetails: boolean`
- `theme: 'light' | 'dark'`
**Description:**
Displays a user's profile summary card with optional details and theme support.
**HTML Usage:**
```html
<app-user-profile-card 
  [userId]="'user123'" 
  [showDetails]="true" 
  theme="dark">
</app-user-profile-card>
```

---

## 2. `WeatherWidget`
**Selector:** `app-weather-widget`
**Inputs:**
- `location: string`
- `units: 'metric' | 'imperial'`
- `showForecast: boolean`
**Description:**
Shows current weather and optional forecast for a given location.
**HTML Usage:**
```html
<app-weather-widget 
  location="New York" 
  units="metric" 
  [showForecast]="true">
</app-weather-widget>
```

---

## 3. `NotificationBanner`
**Selector:** `app-notification-banner`
**Inputs:**
- `message: string`
- `type: 'success' | 'error' | 'info'`
- `dismissible: boolean`
**Description:**
Displays a banner for notifications with customizable type and dismiss option.
**HTML Usage:**
```html
<app-notification-banner 
  message="Operation completed successfully!" 
  type="success" 
  [dismissible]="true">
</app-notification-banner>
```

---

## 4. `ProductGallery`
**Selector:** `app-product-gallery`
**Inputs:**
- `products: Product[]`
- `columns: number`
- `showPrices: boolean`
**Description:**
Renders a responsive gallery of products with optional price display.
**HTML Usage:**
```html
<app-product-gallery 
  [products]="productList" 
  [columns]="3" 
  [showPrices]="true">
</app-product-gallery>
```

---

## 5. `TaskList`
**Selector:** `app-task-list`
**Inputs:**
- `tasks: Task[]`
- `filter: string`
- `showCompleted: boolean`
**Description:**
Lists tasks with filtering and the option to show/hide completed items.
**HTML Usage:**
```html
<app-task-list 
  [tasks]="todoItems" 
  filter="pending" 
  [showCompleted]="false">
</app-task-list>
```

---

## 6. `ChatWindow`
**Selector:** `app-chat-window`
**Inputs:**
- `conversationId: string`
- `user: User`
- `autoScroll: boolean`
**Description:**
Interactive chat window for real-time messaging in a conversation.
**HTML Usage:**
```html
<app-chat-window 
  [conversationId]="'conv_123'" 
  [user]="currentUser" 
  [autoScroll]="true">
</app-chat-window>
```

---

## 7. `InvoiceTable`
**Selector:** `app-invoice-table`
**Inputs:**
- `invoices: Invoice[]`
- `currency: string`
- `showTotals: boolean`
**Description:**
Displays a table of invoices with currency formatting and total calculations.
**HTML Usage:**
```html
<app-invoice-table 
  [invoices]="invoiceList" 
  currency="USD" 
  [showTotals]="true">
</app-invoice-table>
```

---

## 8. `MapLocationPicker`
**Selector:** `app-map-location-picker`
**Inputs:**
- `latitude: number`
- `longitude: number`
- `zoom: number`
**Description:**
Interactive map component for picking and displaying a location.
**HTML Usage:**
```html
<app-map-location-picker 
  [latitude]="37.7749" 
  [longitude]="-122.4194" 
  [zoom]="12">
</app-map-location-picker>
```

---

## 9. `SurveyForm`
**Selector:** `app-survey-form`
**Inputs:**
- `questions: SurveyQuestion[]`
- `submitLabel: string`
- `readonly: boolean`
**Description:**
Dynamic survey form generator with customizable questions and submit button.
**HTML Usage:**
```html
<app-survey-form 
  [questions]="surveyQuestions" 
  submitLabel="Submit Survey" 
  [readonly]="false">
</app-survey-form>
```

---

## 10. `MediaCarousel`
**Selector:** `app-media-carousel`
**Inputs:**
- `mediaItems: MediaItem[]`
- `autoplay: boolean`
- `interval: number`
**Description:**
Carousel for images and videos with autoplay and interval control.
**HTML Usage:**
```html
<app-media-carousel 
  [mediaItems]="carouselItems" 
  [autoplay]="true" 
  [interval]="5000">
</app-media-carousel>
```

---

_Search for a component by its name (e.g., "UserProfileCard") to quickly find its selector, inputs, and description._
