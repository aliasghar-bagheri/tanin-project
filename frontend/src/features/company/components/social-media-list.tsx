'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Button } from '@/shared/components/ui/button';
import { Edit, Trash2, ExternalLink, Loader2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/shared/components/ui/alert-dialog';
import { useState } from 'react';
import { ISocialMedia, ISocialMediaCreation } from '@/shared/types';

interface SocialMediaListProps {
  socialMedia?: ISocialMedia[];
  onEdit: (socialNetwork: ISocialMediaCreation) => void;
  onDelete: (id: string | number) => Promise<void>;
  isLoading: boolean;
  isDeleting: boolean;
}

export default function SocialMediaList({
  socialMedia,
  onEdit,
  onDelete,
  isLoading,
  isDeleting,
}: SocialMediaListProps) {
  const [deletingId, setDeletingId] = useState<string | number | null>(null);

  const handleDelete = async (id: string | number) => {
    setDeletingId(id);
    await onDelete(id);
    setDeletingId(null);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>شبکه های اجتماعی</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center items-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : socialMedia && socialMedia.length > 0 ? (
          <div className="space-y-4">
            {socialMedia.map((socialNetwork) => (
              <div
                key={socialNetwork.id}
                className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium truncate">{socialNetwork.name}</h3>
                  <a
                    href={socialNetwork.address}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground flex items-center hover:underline truncate">
                    <span className="truncate">{socialNetwork.address}</span>
                    <ExternalLink className="h-3 w-3 ml-1 inline flex-shrink-0" />
                  </a>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <Button variant="ghost" size="icon" onClick={() => onEdit(socialNetwork)}>
                    <Edit className="h-4 w-4" />
                    <span className="sr-only">Edit</span>
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4 text-destructive" />
                        <span className="sr-only">Delete</span>
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Social Network</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete {socialNetwork.name}? This action cannot
                          be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(`${socialNetwork.id}`)}
                          disabled={isDeleting && deletingId === `${socialNetwork.id}`}>
                          {isDeleting && deletingId === `${socialNetwork.id}` ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Deleting...
                            </>
                          ) : (
                            'Delete'
                          )}
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">No social networks added yet</div>
        )}
      </CardContent>
    </Card>
  );
}
