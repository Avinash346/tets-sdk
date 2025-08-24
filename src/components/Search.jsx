const searchParkingByRegistration = (registrationQuery) => {
  if (!registrationQuery) {
    return null;
  }

  const cleanQuery = registrationQuery.trim();
  
  try {
    const allKeys = Object.keys(localStorage);
    
    for (let key of allKeys) {
      try {
        const item = localStorage.getItem(key);
        const parsedItem = JSON.parse(item);
        
        if (parsedItem && parsedItem.registration) {
          const registrationInStorage = parsedItem.registration.trim();
          if (registrationInStorage === cleanQuery) {
            return parsedItem;
          }
        }
      } catch {
        continue;
      }
    }
    
    return null;
  } catch (error) {
    console.error('Error searching localStorage:', error);
    return null;
  }
};

export default searchParkingByRegistration;
