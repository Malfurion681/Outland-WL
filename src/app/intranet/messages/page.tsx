import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MessageSquare } from 'lucide-react';

export default function MessagesPage() {
    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Messagerie</CardTitle>
                <CardDescription>Vos conversations privées.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col items-center justify-center h-96 border-2 border-dashed rounded-lg text-center p-8">
                    <MessageSquare className="h-16 w-16 text-muted-foreground mb-4" />
                    <h3 className="text-2xl font-bold text-foreground">
                        Messagerie en cours de construction
                    </h3>
                    <p className="mt-2 text-lg text-muted-foreground">
                        Bientôt, vous pourrez discuter en temps réel avec les autres membres.
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}
