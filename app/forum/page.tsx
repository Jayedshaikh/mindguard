"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import PageContainer from "@/components/layout/PageContainer";
import PageHero from "@/components/common/PageHero";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import api from "@/lib/api";

type Post = {
  _id: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  category: string;
  likeCount: number;
  comments: { content: string }[];
  createdAt: string;
};

export default function ForumPage() {
  const [content, setContent] = useState("");
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  const loadPosts = async () => {
    try {
      const response = await api.get("/forum/posts");
      setPosts(response.data.data.posts || []);
    } catch (error) {
      console.error("Forum fetch error:", error);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handlePost = async () => {
    try {
      if (!content.trim()) return;
      setLoading(true);

      await api.post("/forum/create", {
        content,
        category: "general",
      });

      setContent("");
      loadPosts();
    } catch (error) {
      console.error("Forum create error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="py-14 md:py-20">
        <PageContainer>
          <PageHero
            badge="Anonymous community"
            title="A gentle shared space for expression"
            description="This optional space allows users to share thoughts anonymously and feel less alone in what they are experiencing."
          />

          <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[2rem] border border-border/70 bg-white/85 p-7 soft-shadow">
              <h2 className="text-2xl font-semibold tracking-tight">Share something gently</h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                Anonymous sharing can help reduce emotional isolation when done respectfully.
              </p>

              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share what’s on your mind..."
                className="mt-5 min-h-[180px] rounded-[1.5rem] border-border/70 bg-muted/20"
              />

              <Button
                onClick={handlePost}
                disabled={loading}
                className="mt-5 rounded-full px-6"
              >
                {loading ? "Posting..." : "Share Anonymously"}
              </Button>
            </div>

            <div className="space-y-4">
              {posts.length === 0 ? (
                <div className="rounded-[2rem] border border-border/70 bg-white/85 p-7 text-sm text-muted-foreground soft-shadow">
                  No community posts yet.
                </div>
              ) : (
                posts.map((post) => (
                  <div
                    key={post._id}
                    className="rounded-[2rem] border border-border/70 bg-white/85 p-6 soft-shadow"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-lg">
                        {post.authorAvatar}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{post.authorName}</p>
                        <p className="text-xs text-muted-foreground capitalize">{post.category}</p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-foreground">{post.content}</p>

                    <div className="mt-4 flex items-center gap-5 text-xs text-muted-foreground">
                      <span>{post.likeCount} likes</span>
                      <span>{post.comments?.length || 0} comments</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </PageContainer>
      </section>
    </main>
  );
}