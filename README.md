# TypeScript Google Maps Project

A simple TypeScript project that generates random users and companies
and displays them as markers on a Google Map.

This project demonstrates:

- TypeScript interfaces
- Class-based design
- Integration with Google Maps API
- Random data generation using Faker
- Strong typing and abstraction

## Features

- Generate random users and companies
- Display markers on Google Maps
- Show custom info windows on marker click
- Shared interface (`Mappable`) for extensibility
- Clean separation of concerns

`Install dependencies:`

```bash
npm start
```

`Add Google Maps API script to index.html:`

```bash
<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY"></script>
```

`Start the development server:`

```bash
npx parcel index.html
```

`Server running at http://localhost:1234`
