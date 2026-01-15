import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// Fetch all FAQs
export const getFAQs = () => async (dispatch) => {
    try {
        dispatch({ type: 'FETCH_FAQS_REQUEST' });

        const { data } = await axios.get(`${API_URL}/api/contact/faqs/`);
        console.log("getFAQs data: ", data)
        
        dispatch({ type: 'FETCH_FAQS_SUCCESS', payload: data });
        return data;
    } catch (error) {
        const errorMessage = error.response?.data || error.message;
        dispatch({ type: 'FETCH_FAQS_FAILURE', payload: errorMessage });
        throw errorMessage;
    }
}

// Fetch FAQ categories
export const getFAQCategories = () => async (dispatch) => {
    try {
        dispatch({ type: 'FETCH_FAQ_CATEGORIES_REQUEST' });

        const { data } = await axios.get(`${API_URL}/api/contact/api/faqs/categories/`);
        
        dispatch({ type: 'FETCH_FAQ_CATEGORIES_SUCCESS', payload: data });
        console.log("getFAQsCategories action data: ", data)
        return data;
    } catch (error) {
        const errorMessage = error.response?.data || error.message;
        dispatch({ type: 'FETCH_FAQ_CATEGORIES_FAILURE', payload: errorMessage });
        throw errorMessage;
    }
}

// Fetch FAQs by category
export const getFAQsByCategory = (category) => async (dispatch) => {
    try {
        dispatch({ type: 'FETCH_FAQS_BY_CATEGORY_REQUEST' });

        const { data } = await axios.get(
            `${API_URL}/api/contact/faqs/`, 
            { params: { category } }
        );
        
        dispatch({ type: 'FETCH_FAQS_BY_CATEGORY_SUCCESS', payload: data });
        return data;
    } catch (error) {
        const errorMessage = error.response?.data || error.message;
        dispatch({ type: 'FETCH_FAQS_BY_CATEGORY_FAILURE', payload: errorMessage });
        throw errorMessage;
    }
}

// Create new contact message
export const createContactMessage = (contactData) => async (dispatch) => {
    try {
        dispatch({ type: 'CREATE_CONTACT_MESSAGE_REQUEST' });

        const { data } = await axios.post(
            `${API_URL}/api/contact/contact/`,
            contactData,
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
        dispatch({ type: 'CREATE_CONTACT_MESSAGE_SUCCESS', payload: data });
        return data;
    } catch (error) {
        const errorMessage = error.response?.data || error.message;
        dispatch({ type: 'CREATE_CONTACT_MESSAGE_FAILURE', payload: errorMessage });
        throw errorMessage;
    }
}


// Clear FAQ data from state
export const clearFAQs = () => (dispatch) => {
    dispatch({ type: 'CLEAR_FAQS' });
}