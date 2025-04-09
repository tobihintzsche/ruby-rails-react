# German Soccer Clubs - Ruby on Rails with React & Material UI

This project is a web application that showcases German soccer clubs and leagues using Ruby on Rails for the backend and React with Material UI for the frontend.

## Project Overview

This application allows users to:
- Browse German soccer leagues (Bundesliga, 2. Bundesliga, 3. Liga)
- View clubs within each league
- See detailed information about each club

## Technology Stack

### Backend
- **Ruby on Rails 8.0.2**: A web application framework that follows the Model-View-Controller (MVC) pattern
- **SQLite**: A lightweight database used for development
- **Active Record**: Rails' Object-Relational Mapping (ORM) system for database interactions

### Frontend
- **React 19**: A JavaScript library for building user interfaces
- **TypeScript**: A strongly typed programming language that builds on JavaScript
- **Material UI 7**: A popular React UI framework implementing Google's Material Design
- **esbuild**: A JavaScript bundler used to compile and package the frontend code

## Project Structure

### Rails (Backend)

The Rails application follows the standard MVC architecture:

- **Models** (`app/models/`): Define data structures and relationships
  - `League`: Represents a soccer league with attributes like name and tier
  - `Club`: Represents a soccer club with attributes like name, founded year, city, stadium, and logo

- **Controllers** (`app/controllers/`): Handle HTTP requests and responses
  - `Api::LeaguesController`: Provides JSON endpoints for leagues data
  - `Api::ClubsController`: Provides JSON endpoints for clubs data
  - `ApplicationController`: Serves the main React application

- **Views** (`app/views/`): Contains templates for rendering HTML
  - The main application uses a single view (`app/views/application/index.html.erb`) that serves as the container for the React application

- **Database** (`db/`): Contains database schema and seed data
  - `schema.rb`: Defines the database structure
  - `seeds.rb`: Contains initial data for leagues and clubs

### React (Frontend)

The React application is organized in the `app/javascript/` directory:

- **Entry Point** (`app/javascript/application.ts`): Initializes the React application
- **Components** (`app/javascript/components/`): React components that make up the UI
  - `App.tsx`: The main component that manages routing and state
  - `Header.tsx`: The application header with navigation
  - `LeagueList.tsx`: Displays all leagues
  - `ClubList.tsx`: Displays clubs within a selected league
  - `ClubDetails.tsx`: Shows detailed information about a selected club
- **Types** (`app/javascript/types.ts`): TypeScript type definitions for the application

## API Endpoints

The application provides the following API endpoints:

- `GET /api/leagues`: Returns a list of all leagues with basic club information
- `GET /api/leagues/:id`: Returns detailed information about a specific league and its clubs
- `GET /api/clubs`: Returns a list of all clubs with their league information
- `GET /api/clubs/:id`: Returns detailed information about a specific club

## Getting Started

### Prerequisites

- Ruby 3.2.0 or higher
- Rails 8.0.2 or higher
- Node.js 20.x or higher
- pnpm (or npm/yarn)

### Installation

1. Clone the repository
2. Install Ruby dependencies:
   ```
   bundle install
   ```
3. Install JavaScript dependencies:
   ```
   pnpm install
   ```
4. Set up the database:
   ```
   rails db:create db:migrate db:seed
   ```

### Running the Application

Start the development server:
```
bin/dev
```

This command starts both the Rails server and the esbuild watcher for JavaScript files. The application will be available at http://localhost:3000.

## Understanding the Code (For Beginners)

### Ruby on Rails Basics

- **Routes** (`config/routes.rb`): Define URL patterns and map them to controller actions
- **Models** (`app/models/`): Define data structures and relationships between them
- **Controllers** (`app/controllers/`): Handle requests, interact with models, and prepare data for views
- **Migrations** (`db/migrate/`): Define database schema changes in a structured way
- **Seeds** (`db/seeds.rb`): Provide initial data for the application

### React Basics

- **Components**: Reusable UI elements that can manage their own state
- **Props**: Data passed from parent to child components
- **State**: Data that changes over time within a component
- **Hooks**: Functions that let you use state and other React features in functional components
  - `useState`: Manages component state
  - `useEffect`: Handles side effects like data fetching

### Integration Between Rails and React

- Rails serves the initial HTML page with a container for the React application
- React components make API calls to Rails endpoints to fetch data
- The esbuild bundler compiles React code into JavaScript that browsers can understand

## Development Workflow

1. Define models and migrations in Rails
2. Create controllers and API endpoints
3. Develop React components that consume the API
4. Style the application using Material UI components

## Learning Resources

### Ruby on Rails
- [Ruby on Rails Guides](https://guides.rubyonrails.org/)
- [Ruby on Rails API Documentation](https://api.rubyonrails.org/)

### React
- [React Documentation](https://react.dev/)
- [Material UI Documentation](https://mui.com/material-ui/)

### JavaScript/ES6
- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

## Next Steps for Learning

1. Try adding more features to the application:
   - User authentication
   - The ability to add/edit clubs and leagues
   - More detailed statistics for clubs
   - Player information

2. Explore more advanced Rails features:
   - Active Storage for file uploads
   - Action Cable for real-time features
   - Background jobs with Active Job

3. Deepen your React knowledge:
   - State management with Redux or Context API
   - React Router for more complex routing
   - Custom hooks for reusable logic
