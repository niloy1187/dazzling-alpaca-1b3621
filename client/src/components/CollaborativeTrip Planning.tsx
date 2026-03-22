import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Users, Plus, MessageSquare, CheckCircle, Clock, AlertCircle, Trash2, Edit2 } from 'lucide-react';

interface Collaborator {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'owner' | 'editor' | 'viewer';
  joinedDate: Date;
}

interface TripTask {
  id: string;
  title: string;
  description: string;
  assignedTo: string;
  dueDate: Date;
  status: 'pending' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
}

interface TripComment {
  id: string;
  author: string;
  content: string;
  timestamp: Date;
  likes: number;
}

/**
 * CollaborativeTrip Planning Component
 * 
 * Collaborative trip planning with:
 * - Multi-user collaboration
 * - Task assignment and tracking
 * - Real-time comments and discussions
 * - Permission management
 * - Activity timeline
 */
export default function CollaborativeTripPlanning() {
  const [collaborators, setCollaborators] = useState<Collaborator[]>([
    {
      id: '1',
      name: 'You',
      email: 'you@example.com',
      avatar: '👤',
      role: 'owner',
      joinedDate: new Date(Date.now() - 30 * 24 * 60 * 60000),
    },
    {
      id: '2',
      name: 'Sarah',
      email: 'sarah@example.com',
      avatar: '👩',
      role: 'editor',
      joinedDate: new Date(Date.now() - 20 * 24 * 60 * 60000),
    },
    {
      id: '3',
      name: 'John',
      email: 'john@example.com',
      avatar: '👨',
      role: 'editor',
      joinedDate: new Date(Date.now() - 15 * 24 * 60 * 60000),
    },
  ]);

  const [tasks, setTasks] = useState<TripTask[]>([
    {
      id: '1',
      title: 'Book flights',
      description: 'Book round-trip flights to Bangkok',
      assignedTo: '1',
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60000),
      status: 'completed',
      priority: 'high',
    },
    {
      id: '2',
      title: 'Reserve hotels',
      description: 'Book 5-star hotels for 12 nights',
      assignedTo: '2',
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60000),
      status: 'in-progress',
      priority: 'high',
    },
    {
      id: '3',
      title: 'Plan restaurant reservations',
      description: 'Book Michelin-starred restaurants',
      assignedTo: '3',
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60000),
      status: 'pending',
      priority: 'medium',
    },
  ]);

  const [comments, setComments] = useState<TripComment[]>([
    {
      id: '1',
      author: 'Sarah',
      content: 'Can\'t wait for this trip! Should we try street food too?',
      timestamp: new Date(Date.now() - 2 * 60 * 60000),
      likes: 2,
    },
    {
      id: '2',
      author: 'John',
      content: 'I found an amazing night market tour. Should we add it?',
      timestamp: new Date(Date.now() - 60 * 60000),
      likes: 1,
    },
  ]);

  const [newComment, setNewComment] = useState('');
  const [newCollaboratorEmail, setNewCollaboratorEmail] = useState('');
  const [showInvite, setShowInvite] = useState(false);

  const handleAddCollaborator = () => {
    if (newCollaboratorEmail) {
      const newCollaborator: Collaborator = {
        id: Date.now().toString(),
        name: newCollaboratorEmail.split('@')[0],
        email: newCollaboratorEmail,
        avatar: '👤',
        role: 'editor',
        joinedDate: new Date(),
      };
      setCollaborators([...collaborators, newCollaborator]);
      setNewCollaboratorEmail('');
      setShowInvite(false);
    }
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment: TripComment = {
        id: Date.now().toString(),
        author: 'You',
        content: newComment,
        timestamp: new Date(),
        likes: 0,
      };
      setComments([comment, ...comments]);
      setNewComment('');
    }
  };

  const handleUpdateTaskStatus = (id: string, status: TripTask['status']) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status } : task))
    );
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return '✅';
      case 'in-progress':
        return '⏳';
      case 'pending':
        return '⏱️';
      default:
        return '📌';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'low':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'owner':
        return 'bg-purple-100 text-purple-700';
      case 'editor':
        return 'bg-blue-100 text-blue-700';
      case 'viewer':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const completedTasks = tasks.filter((t) => t.status === 'completed').length;
  const totalTasks = tasks.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2 mb-2">
          <Users className="w-6 h-6" />
          Collaborative Trip Planning
        </h2>
        <p className="text-muted-foreground">
          Plan your trip together with friends and family in real-time
        </p>
      </div>

      {/* Progress Overview */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Trip Planning Progress</h3>
          <span className="text-2xl font-bold text-blue-900">
            {completedTasks}/{totalTasks}
          </span>
        </div>
        <div className="w-full bg-blue-200 rounded-full h-3">
          <div
            className="bg-blue-600 h-full rounded-full transition-all"
            style={{ width: `${(completedTasks / totalTasks) * 100}%` }}
          />
        </div>
        <p className="text-sm text-blue-800 mt-2">
          {completedTasks} of {totalTasks} tasks completed
        </p>
      </Card>

      {/* Collaborators */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold flex items-center gap-2">
            <Users className="w-4 h-4" />
            Collaborators ({collaborators.length})
          </h3>
          <Button
            size="sm"
            onClick={() => setShowInvite(!showInvite)}
            className="gap-2"
          >
            <Plus className="w-4 h-4" />
            Invite
          </Button>
        </div>

        {showInvite && (
          <div className="mb-4 p-4 bg-muted rounded-lg">
            <div className="flex gap-2">
              <Input
                placeholder="Enter email address"
                value={newCollaboratorEmail}
                onChange={(e) => setNewCollaboratorEmail(e.target.value)}
              />
              <Button onClick={handleAddCollaborator} className="gap-2">
                <Plus className="w-4 h-4" />
                Add
              </Button>
            </div>
          </div>
        )}

        <div className="space-y-2">
          {collaborators.map((collab) => (
            <div key={collab.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-3 flex-1">
                <span className="text-2xl">{collab.avatar}</span>
                <div className="flex-1">
                  <p className="font-medium">{collab.name}</p>
                  <p className="text-xs text-muted-foreground">{collab.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-medium px-2 py-1 rounded ${getRoleColor(collab.role)}`}>
                  {collab.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Tasks */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          Trip Planning Tasks
        </h3>

        <div className="space-y-3">
          {tasks.map((task) => {
            const assignee = collaborators.find((c) => c.id === task.assignedTo);
            return (
              <div
                key={task.id}
                className="p-4 border rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-start gap-3 flex-1">
                    <span className="text-2xl mt-1">{getStatusIcon(task.status)}</span>
                    <div className="flex-1">
                      <p className="font-medium">{task.title}</p>
                      <p className="text-sm text-muted-foreground">{task.description}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span className={`text-xs font-medium px-2 py-1 rounded ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">Assigned to:</span>
                    <span className="font-medium">{assignee?.name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    {task.dueDate.toLocaleDateString()}
                  </div>
                </div>

                {task.status !== 'completed' && (
                  <div className="mt-3 flex gap-2">
                    {task.status === 'pending' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleUpdateTaskStatus(task.id, 'in-progress')}
                      >
                        Start
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleUpdateTaskStatus(task.id, 'completed')}
                    >
                      Mark Complete
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Discussion */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <MessageSquare className="w-4 h-4" />
          Trip Discussion
        </h3>

        {/* Add Comment */}
        <div className="mb-4 p-4 bg-muted rounded-lg">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Share your thoughts about the trip..."
            className="w-full px-3 py-2 border rounded-md text-sm mb-2"
            rows={2}
          />
          <Button onClick={handleAddComment} className="gap-2">
            <MessageSquare className="w-4 h-4" />
            Post Comment
          </Button>
        </div>

        {/* Comments */}
        <div className="space-y-3">
          {comments.map((comment) => (
            <div key={comment.id} className="p-3 bg-muted rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <p className="font-medium text-sm">{comment.author}</p>
                <p className="text-xs text-muted-foreground">
                  {comment.timestamp.toLocaleTimeString()}
                </p>
              </div>
              <p className="text-sm mb-2">{comment.content}</p>
              <Button
                size="sm"
                variant="ghost"
                className="text-xs gap-1"
              >
                ❤️ {comment.likes}
              </Button>
            </div>
          ))}
        </div>
      </Card>

      {/* Activity Timeline */}
      <Card className="p-6 bg-purple-50 border-purple-200">
        <h3 className="font-semibold mb-4">📅 Activity Timeline</h3>

        <div className="space-y-3">
          {[
            { action: 'Sarah joined the trip', time: '2 hours ago', icon: '👩' },
            { action: 'John completed "Book flights"', time: '4 hours ago', icon: '✅' },
            { action: 'You invited Sarah', time: '1 day ago', icon: '📧' },
            { action: 'Trip created', time: '5 days ago', icon: '🎯' },
          ].map((item, idx) => (
            <div key={idx} className="flex gap-3">
              <span className="text-lg flex-shrink-0">{item.icon}</span>
              <div className="flex-1">
                <p className="text-sm font-medium">{item.action}</p>
                <p className="text-xs text-muted-foreground">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Tips */}
      <Card className="p-4 bg-amber-50 border-amber-200">
        <h4 className="font-semibold mb-2">💡 Collaboration Tips</h4>
        <ul className="space-y-1 text-sm text-muted-foreground">
          <li>✓ Assign tasks to keep everyone accountable</li>
          <li>✓ Use comments to discuss ideas and preferences</li>
          <li>✓ Set clear deadlines for important bookings</li>
          <li>✓ Review the timeline to stay on track</li>
        </ul>
      </Card>
    </div>
  );
}
