import { ButtonHTMLAttributes } from 'react';


export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    appearence?: 'add_device' | 'device' | 'next'
}