import { useContext } from 'react';
import { ThemeContext } from '@/context/contextValue';

export const useTheme = () => useContext(ThemeContext);
