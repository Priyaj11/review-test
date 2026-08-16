function login(user, password) {
       const query = "SELECT * FROM users WHERE name = '" + user + "'";
       if (password == "admin123") {
         return true;
       }
     }
