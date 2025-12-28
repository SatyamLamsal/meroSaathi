'use client';
import { UserCircle, LogOut } from "lucide-react";
import { useUser, useAuth } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const handleSignOut = () => {
    if (auth) {
      auth.signOut();
      router.push('/login');
    }
  };

  return (
    <div className="container mx-auto max-w-4xl p-4 sm:p-6">
      <header className="mb-8 text-center">
        <UserCircle className="mx-auto h-16 w-16 text-primary" />
        <h1 className="text-4xl font-bold font-headline text-foreground mt-4">
          Profile
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          Manage your account and settings.
        </p>
      </header>
      
      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {isUserLoading ? (
            <>
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-8 w-1/2" />
              <Skeleton className="h-8 w-full" />
            </>
          ) : user ? (
            <div>
              <p><strong>Name:</strong> {user.displayName || 'Not set'}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>User ID:</strong> {user.uid}</p>
              <p><strong>Status:</strong> {user.isAnonymous ? 'Anonymous User' : 'Signed In'}</p>
            </div>
          ) : (
            <p>You are not signed in.</p>
          )}

          {user && (
            <Button variant="destructive" onClick={handleSignOut}>
              <LogOut className="mr-2 h-4 w-4" /> Sign Out
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
