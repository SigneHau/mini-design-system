"use client";
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function SessionsForm({
    teacher_name,
    title,
    starts_at,
    ends_at,
    location,
    onTeacher_nameChange,
    onTitleChange,
    onStarts_atChange,
    onEnds_atChange,
    onLocationChange,
    onSubmit
}) {
    return (
        <Card className="w-full max-w-sm">
            <CardHeader>
                <CardTitle>Create a Session</CardTitle>
                <CardDescription>Enter your information to the session</CardDescription>
            </CardHeader>

            <CardContent>
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                    <div>
                        <Label htmlFor="title">Subject</Label>
                        <Input id="title" value={title} onChange={onTitleChange} required />
                    </div>
                    <div>
                        <Label htmlFor="teacher_name">Teacher Name</Label>
                        <Input id="teacher_name" value={teacher_name} onChange={onTeacher_nameChange} required />
                    </div>
                    <div>
                        <Label htmlFor="starts_at">Starts At</Label>
                        <Input id="starts_at" type="datetime-local" value={starts_at} onChange={onStarts_atChange} required />
                    </div>
                    <div>
                        <Label htmlFor="ends_at">Ends At</Label>
                        <Input id="ends_at" type="datetime-local" value={ends_at} onChange={onEnds_atChange} required />
                    </div>
                    <div>
                        <Label htmlFor="location">Location</Label>
                        <Input id="location" value={location} onChange={onLocationChange} />
                    </div>
                </form>
            </CardContent>

            <CardFooter>
                <Button className="w-full" variant="myDesign" onClick={onSubmit}>
                    Create Session
                </Button>
            </CardFooter>
        </Card>
    )
}
