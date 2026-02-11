 import { createClient } from "jsr:@supabase/supabase-js@2.49.8";

const client = () => createClient( 'https://kkqlyhbqzsdtbamcwzii.supabase.co',
 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtrcWx5aGJxenNkdGJhbWN3emlpIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MzM4MzM2NywiZXhwIjoyMDc4OTU5MzY3fQ.fgi0QG7Hu-Ycx52vVXZH_UzOh3L_7NzQI8cpJ37iTL0'
);
 
 
 export const insertInitialBalance = async (user: { id: string }) => {  
    const supabase = client();
    const { data, error } = await supabase.from("user_balances").insert([
    { user_id: user.id, balences: {amount:50} },
  ])
  .select()
    if (error) {  
        console.log(JSON.stringify(error, null, 2));

    console.log('Error inserting initial balance:', error);  
  } else {  
    console.log('Initial balance inserted for user:', user.id);  
  }     
};