import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { CheckCircle, Clock, Lock, ArrowRight } from 'lucide-react'

const ContentSection = ({ 
  title, 
  description, 
  content, 
  isCompleted, 
  isLocked, 
  estimatedTime, 
  onStartQuiz, 
  onBack,
  quizScore 
}) => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Button 
        variant="ghost" 
        onClick={onBack}
        className="mb-6 hover-lift"
      >
        ← Back to Home
      </Button>
      
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {title}
            </h1>
            {isCompleted && (
              <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                <CheckCircle className="h-4 w-4 mr-1" />
                Completed
              </Badge>
            )}
            {isLocked && (
              <Badge variant="outline">
                <Lock className="h-4 w-4 mr-1" />
                Locked
              </Badge>
            )}
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{estimatedTime} min read</span>
          </div>
        </div>
        
        <p className="text-xl text-muted-foreground mb-6">
          {description}
        </p>
        
        {quizScore && (
          <div className="mb-6">
            <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-green-800 dark:text-green-200">
                      Quiz Completed
                    </p>
                    <p className="text-sm text-green-600 dark:text-green-400">
                      Your score: {quizScore}%
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {quizScore >= 80 ? '✓' : '✗'}
                    </div>
                    <p className="text-xs text-green-600 dark:text-green-400">
                      {quizScore >= 80 ? 'Passed' : 'Retake needed'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <div className="prose prose-lg max-w-none dark:prose-invert mb-12">
        {content}
      </div>

      <Card className="border-2 border-dashed border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>Ready to Test Your Knowledge?</span>
            <ArrowRight className="h-5 w-5" />
          </CardTitle>
          <CardDescription>
            Complete the quiz to unlock the next section. You need to score at least 80% to pass.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium">Quiz Requirements</p>
              <p className="text-sm text-muted-foreground">5 questions • 80% to pass • Multiple attempts allowed</p>
            </div>
            <Button 
              onClick={onStartQuiz}
              className="hover-lift"
              disabled={isLocked}
            >
              {quizScore ? 'Retake Quiz' : 'Start Quiz'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ContentSection

