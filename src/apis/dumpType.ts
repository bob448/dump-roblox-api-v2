export interface ClassMember {
    Category: string;
    MemberType: string;
    Name: string;
    Security: {
        Read: string;
        Write: string;
    };
    Serialization?: {
        CanLoad: boolean;
        CanSave: boolean;
    };
    ThreadSafety: string;
    ValueType?: {
        Category: string;
        Name: string;
    };
}

export interface Class {
    Members: ClassMember[];
    MemoryCategory: string;
    Name: string;
    Superclass: string;
    Tags?: string[];
}

export interface EnumItem {
    Name: string;
    Value: number;
}

export interface Enum {
    Items: EnumItem[];
    Name: string;
}

export interface ApiDump {
    Classes: Class[];
    Enums: Enum[];
    Version: number;
}
