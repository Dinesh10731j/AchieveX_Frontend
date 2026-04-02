"use client";

import { useParams } from "next/navigation";

import { EmptyState } from "@/components/shared/empty-state";
import { PageTitle } from "@/components/shared/page-title";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/store/auth-store";
import { useBookmarks, useFollowUser, useUserProfile } from "@/features/user/hooks";

export default function ProfilePage() {
  const params = useParams<{ username: string }>();
  const auth = useAuth();

  const routeParam = params?.username ?? "";
  const userId = routeParam === "me" || routeParam === "demo" ? auth.user?.id ?? "" : routeParam;

  const profile = useUserProfile(userId);
  const follow = useFollowUser(profile.data?.id ?? "");
  const bookmarks = useBookmarks();

  return (
    <div className="space-y-6">
      <PageTitle title={profile.data ? profile.data.name : "Profile"} subtitle={profile.data?.bio ?? "Your manifestation profile and social graph"} />

      {profile.data && (
        <Card className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-lg font-semibold">{profile.data.name}</p>
            <p className="text-sm text-text-dim">
              {profile.data.followersCount} followers | {profile.data.followingCount} following
            </p>
          </div>
          {auth.user?.id !== profile.data.id && (
            <Button onClick={() => follow.mutate(Boolean(profile.data?.isFollowing))}>
              {profile.data.isFollowing ? "Following" : "Follow"}
            </Button>
          )}
        </Card>
      )}

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Bookmarks</h2>
        {bookmarks.data?.length ? (
          bookmarks.data.map((item) => (
            <Card key={item.id} className="p-4">
              <p className="font-medium">{item.title}</p>
              <p className="text-sm text-text-dim">{item.description}</p>
            </Card>
          ))
        ) : (
          <EmptyState title="No bookmarks yet" description="Saved goals from the community will appear here." />
        )}
      </section>
    </div>
  );
}
