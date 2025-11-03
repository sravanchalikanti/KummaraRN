import React, { useEffect } from 'react';
import { View, Button } from 'react-native';
import { createTables, insertUser, getUsers } from '../database';

const UserScreen = () => {
  useEffect(() => {
    (async () => {
      await createTables();
      await insertUser({ name: 'Sravan', email: 'sravan@demo.com', age: 28 });
      const data = await getUsers();
      console.log('👥 Users:', data);
    })();
  }, []);

  return (
    <View>
      <Button
        title="Add Random User"
        onPress={() =>
          insertUser({
            name: `User${Math.floor(Math.random() * 1000)}`,
            email: `test${Math.floor(Math.random() * 1000)}@mail.com`,
            age: 25,
          })
        }
      />
    </View>
  );
};

export default UserScreen;