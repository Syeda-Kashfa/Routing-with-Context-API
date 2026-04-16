export const reducer = (state, action) => {
  
  switch (action.type) {
    case "USER_LOGIN": {
      return { ...state, user: action.payload }
    }
    case "USER_LOGOUT": {
      return { ...state, user: null } 
    }
    case "CHANGE_THEME": {
      return { ...state, darkTheme: !state.darkTheme }
    }
    case "TOGGLE_THEME":
      return {
        ...state,
        theme: state.theme === "dark" ? "light" : "dark"
      };
    default: {
     return state
    }
  }
}