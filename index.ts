// Practical Use Cases

// API Request Validation

// One of the most common use cases for Zod is validating API requests. Here’s how you might validate an incoming request body:

import express from 'express'
import { z } from 'zod';

const app = express();

const UserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  age: z.number().min(18),
  isActive: z.boolean().default(true)
});

type User = z.infer<typeof UserSchema>;


const CreatePostSchema = z.object({
    title: z.string().min(5).max(100),
    content: z.string().min(10),
    tags: z.array(z.string()).default([])
});

app.post('/post', (req, res) => {
    const result = CreatePostSchema.safeParse(req.body);
    //Always use safeParse instead of parse when handling user input to avoid throwing exceptions


    if (!result.success) {
        return res.status(400).json({ errors: result.error.format() });
    }

    // Your validated data is now available in result.data
    const post = result.data;
    // ... handle the post creation
});



// Advanced Features

// Zod really shines when you need to handle complex data structures. You can create nested schemas, optional fields, and even conditional validation:

const AddressSchema = z.object({
    street: z.string(),
    city: z.string(),
    country: z.string(),
    zipCode: z.string()
});

const ExtendedUserSchema = UserSchema.extend({
    addresses: z.array(AddressSchema),
    preferences: z.object({
        newsletter: z.boolean(),
        theme: z.enum(['light', 'dark']).default('light')
    }).optional()
});