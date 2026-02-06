interface PropertyData {
    name: string;
    description: string;
    priceRange?: string;
    image: string;
    location: string;
    propertyType?: string;
    numberOfRooms?: number;
    floorSize?: string;
}

interface PropertySchemaProps {
    property: PropertyData;
}

/**
 * PropertySchema Component
 * Adds JSON-LD structured data for real estate listings
 * Improves SEO and rich snippets in search results
 */
export const PropertySchema = ({ property }: PropertySchemaProps) => {
    const schema = {
        "@context": "https://schema.org",
        "@type": "RealEstateListing",
        "name": property.name,
        "description": property.description,
        "image": property.image,
        "address": {
            "@type": "PostalAddress",
            "addressLocality": property.location,
            "addressCountry": "BR"
        },
        ...(property.priceRange && { "priceRange": property.priceRange }),
        ...(property.propertyType && { "additionalType": property.propertyType }),
        ...(property.numberOfRooms && { "numberOfRooms": property.numberOfRooms }),
        ...(property.floorSize && { "floorSize": property.floorSize }),
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};
