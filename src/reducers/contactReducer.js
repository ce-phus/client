// Initial state for FAQs
const initialFAQsState = {
    faqs: [],
    loading: false,
    error: null,
    categories: [],
    categoriesLoading: false,
    categoriesError: null,
    filteredFAQs: [],
    filterLoading: false,
    filterError: null
};

// Initial state for Contact Messages
const initialContactState = {
    contactMessage: null,
    loading: false,
    error: null,
    success: false
};

// FAQs Reducer
export const faqsReducer = (state = initialFAQsState, action) => {
    switch (action.type) {
        // Fetch all FAQs cases
        case 'FETCH_FAQS_REQUEST':
            return {
                ...state,
                loading: true,
                error: null
            };
        case 'FETCH_FAQS_SUCCESS':
            return {
                ...state,
                loading: false,
                faqs: action.payload.results,
                error: null
            };
        case 'FETCH_FAQS_FAILURE':
            return {
                ...state,
                loading: false,
                error: action.payload
            };
        
        // Fetch FAQ categories cases
        case 'FETCH_FAQ_CATEGORIES_REQUEST':
            return {
                ...state,
                categoriesLoading: true,
                categoriesError: null
            };
        case 'FETCH_FAQ_CATEGORIES_SUCCESS':
            return {
                ...state,
                categoriesLoading: false,
                categories: action.payload,
                categoriesError: null
            };
        case 'FETCH_FAQ_CATEGORIES_FAILURE':
            return {
                ...state,
                categoriesLoading: false,
                categoriesError: action.payload
            };
        
        // Fetch FAQs by category cases
        case 'FETCH_FAQS_BY_CATEGORY_REQUEST':
            return {
                ...state,
                filterLoading: true,
                filterError: null
            };
        case 'FETCH_FAQS_BY_CATEGORY_SUCCESS':
            return {
                ...state,
                filterLoading: false,
                filteredFAQs: action.payload,
                filterError: null
            };
        case 'FETCH_FAQS_BY_CATEGORY_FAILURE':
            return {
                ...state,
                filterLoading: false,
                filterError: action.payload
            };
        
        // Clear FAQs
        case 'CLEAR_FAQS':
            return initialFAQsState;
        
        default:
            return state;
    }
};

// Contact Messages Reducer
export const contactReducer = (state = initialContactState, action) => {
    switch (action.type) {
        // Create contact message cases
        case 'CREATE_CONTACT_MESSAGE_REQUEST':
            return {
                ...state,
                loading: true,
                error: null,
                success: false
            };
        case 'CREATE_CONTACT_MESSAGE_SUCCESS':
            return {
                ...state,
                loading: false,
                contactMessage: action.payload,
                success: true,
                error: null
            };
        case 'CREATE_CONTACT_MESSAGE_FAILURE':
            return {
                ...state,
                loading: false,
                error: action.payload,
                success: false
            };
        
        // Clear contact state
        case 'CLEAR_CONTACT_MESSAGES':
            return initialContactState;
        
        default:
            return state;
    }
};