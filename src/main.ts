import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// Amplify configuration
import { Amplify } from 'aws-amplify';
import amplify from "./amplifyconfiguration.json";

Amplify.configure(amplify);

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
