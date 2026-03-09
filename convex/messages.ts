import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const sendMessage = mutation({
  args: {
    user: v.string(),
    text: v.string(),
  },

  handler: async (ctx, args) => {
    await ctx.db.insert("messages", {
      user: args.user,
      text: args.text,
    });
  },
});

export const getMessages = query({
  handler: async (ctx) => {
    return await ctx.db.query("messages").collect();
  },
});
