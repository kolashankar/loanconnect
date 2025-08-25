import { 
  contacts, 
  users, 
  blogPosts, 
  affiliateLinks,
  type User, 
  type InsertUser, 
  type Contact, 
  type InsertContact, 
  type BlogPost,
  type AffiliateLink,
  type InsertAffiliateLink
} from "@/shared/schema";
import { db } from "./db";
import { eq, desc, sql } from "drizzle-orm";

export interface IStorage {
  getUser(clerkId: string): Promise<User | undefined>;
  createUser(insertUser: InsertUser): Promise<User>;
  createContact(insertContact: InsertContact): Promise<Contact>;
  getBlogPosts(): Promise<BlogPost[]>;
  getAdminStats(): Promise<any>;
  getAllContacts(): Promise<Contact[]>;
  getAllLoanApplications(): Promise<any[]>;
  updateContactStatus(id: number, status: string): Promise<Contact>;
  updateLoanApplicationStatus(id: number, status: string): Promise<any>;
  
  // Affiliate Links methods
  getAffiliateLinks(): Promise<AffiliateLink[]>;
  getAllAffiliateLinks(): Promise<AffiliateLink[]>;
  createAffiliateLink(insertAffiliateLink: InsertAffiliateLink): Promise<AffiliateLink>;
  updateAffiliateLink(id: number, updateData: Partial<InsertAffiliateLink>): Promise<AffiliateLink>;
  deleteAffiliateLink(id: number): Promise<void>;
  incrementAffiliateLinkClicks(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(clerkId: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.clerkId, clerkId));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const [contact] = await db
      .insert(contacts)
      .values(insertContact)
      .returning();
    return contact;
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    const posts = await db
      .select()
      .from(blogPosts)
      .where(eq(blogPosts.published, true))
      .orderBy(desc(blogPosts.createdAt));
    return posts;
  }

  async getAdminStats(): Promise<any> {
    const [totalUsers] = await db.select({ count: sql<number>`count(*)` }).from(users);
    const [totalContacts] = await db.select({ count: sql<number>`count(*)` }).from(contacts);
    const [totalBlogPosts] = await db.select({ count: sql<number>`count(*)` }).from(blogPosts);
    
    const recentContacts = await db
      .select()
      .from(contacts)
      .orderBy(desc(contacts.createdAt))
      .limit(5);

    return {
      totalUsers: totalUsers.count,
      totalContacts: totalContacts.count,
      totalLoanApplications: 0, // Will be updated when we have loan applications
      totalBlogPosts: totalBlogPosts.count,
      recentContacts,
    };
  }

  async getAllContacts(): Promise<Contact[]> {
    return await db
      .select()
      .from(contacts)
      .orderBy(desc(contacts.createdAt));
  }

  async getAllLoanApplications(): Promise<any[]> {
    // Return empty array for now since we don't have loan applications table populated
    return [];
  }

  async updateContactStatus(id: number, status: string): Promise<Contact> {
    const [updatedContact] = await db
      .update(contacts)
      .set({ status })
      .where(eq(contacts.id, id))
      .returning();
    return updatedContact;
  }

  async updateLoanApplicationStatus(id: number, status: string): Promise<any> {
    // Return empty object for now since we don't have loan applications table populated
    return {};
  }

  // Affiliate Links methods
  async getAffiliateLinks(): Promise<AffiliateLink[]> {
    return await db
      .select()
      .from(affiliateLinks)
      .where(eq(affiliateLinks.isActive, true))
      .orderBy(desc(affiliateLinks.sortOrder), desc(affiliateLinks.createdAt));
  }

  async getAllAffiliateLinks(): Promise<AffiliateLink[]> {
    return await db
      .select()
      .from(affiliateLinks)
      .orderBy(desc(affiliateLinks.createdAt));
  }

  async createAffiliateLink(insertAffiliateLink: InsertAffiliateLink): Promise<AffiliateLink> {
    const [link] = await db
      .insert(affiliateLinks)
      .values(insertAffiliateLink)
      .returning();
    return link;
  }

  async updateAffiliateLink(id: number, updateData: Partial<InsertAffiliateLink>): Promise<AffiliateLink> {
    const [link] = await db
      .update(affiliateLinks)
      .set({ ...updateData, updatedAt: new Date() })
      .where(eq(affiliateLinks.id, id))
      .returning();
    return link;
  }

  async deleteAffiliateLink(id: number): Promise<void> {
    await db
      .delete(affiliateLinks)
      .where(eq(affiliateLinks.id, id));
  }

  async incrementAffiliateLinkClicks(id: number): Promise<void> {
    await db
      .update(affiliateLinks)
      .set({ 
        clickCount: sql`${affiliateLinks.clickCount} + 1`,
        updatedAt: new Date()
      })
      .where(eq(affiliateLinks.id, id));
  }
}

export const storage = new DatabaseStorage();
