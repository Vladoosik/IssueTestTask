import AsyncStorage from '@react-native-async-storage/async-storage';

export class Storage {
  static async getItem<T>(key: string): Promise<T | null> {
    try {
      const value = await AsyncStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error(`Error getting item ${key}:`, error);
      return null;
    }
  }

  static async setItem<T>(key: string, value: T): Promise<boolean> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error setting item ${key}:`, error);
      return false;
    }
  }

  static async removeItem(key: string): Promise<boolean> {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing item ${key}:`, error);
      return false;
    }
  }

  static async clear(): Promise<boolean> {
    try {
      await AsyncStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  }

  static async getAllKeys(): Promise<readonly string[]> {
    try {
      return await AsyncStorage.getAllKeys();
    } catch (error) {
      console.error('Error getting all keys:', error);
      return [];
    }
  }

  static async multiGet<T>(keys: readonly string[]): Promise<[string, T | null][]> {
    try {
      const values = await AsyncStorage.multiGet([...keys]);
      return values.map(([key, value]) => [
        key,
        value ? JSON.parse(value) : null,
      ]) as [string, T | null][];
    } catch (error) {
      console.error('Error multi getting items:', error);
      return keys.map(key => [key, null]) as [string, T | null][];
    }
  }

  static async multiSet(items: [string, unknown][]): Promise<boolean> {
    try {
      const stringifiedItems: [string, string][] = items.map(([key, value]) => [
        key,
        JSON.stringify(value),
      ]);
      await AsyncStorage.multiSet(stringifiedItems);
      return true;
    } catch (error) {
      console.error('Error multi setting items:', error);
      return false;
    }
  }

  static async multiRemove(keys: string[]): Promise<boolean> {
    try {
      await AsyncStorage.multiRemove(keys);
      return true;
    } catch (error) {
      console.error('Error multi removing items:', error);
      return false;
    }
  }
}

