const roomSchema = new mongoose.Schema({
    roomNumber: { type: String,
         required: true,
          unique: true
         },
    category: { type: mongoose.Schema.Types.ObjectId,
         ref: 'Category',
          required: true
         },
    floor: { type: Number,
         required: true
         },
    pricePerNight: { type: Number, 
        required: true 
    },

    // New Field: View Type
    viewType: {
        type: String,
        required: true,
        enum: ['Sea View', 'City View', 'Garden View', 'Pool View', 'Mountain View', 'No View']
    },

    roomPhotos: {
        type: [String],
        validate: [val => val.length <= 4, 'Max 4 photos allowed']
    },
    features: { type: [String], default: [] },
    status: { type: String, enum: ['Available', 'Booked', 'Maintenance'], default: 'Available' }
}, { timestamps: true });