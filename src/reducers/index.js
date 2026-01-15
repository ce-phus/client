import { combineReducers } from 'redux';
import { packageReducer } from './packageReducer';
import { bookingReducer } from './bookingReducer';
import { studioReducer } from './studioReducer';
import { faqsReducer, contactReducer } from './contactReducer';

export const rootReducer = combineReducers({
    packages: packageReducer,
    bookings: bookingReducer,
    studio: studioReducer,
    faqs: faqsReducer,
    contact: contactReducer
});