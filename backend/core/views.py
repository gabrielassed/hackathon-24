from django.contrib.auth.models import Group
from django.db import transaction
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import viewsets, status
from core.models import Answer, FormSubmission, User, Question

from core.serializers import UserSerializer, GroupSerializer

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer


class GroupViewSet(viewsets.ModelViewSet):
    queryset = Group.objects.all()
    serializer_class = GroupSerializer


@api_view(['GET'])
def get_all_questions(request):
    questions = Question.objects.all().order_by('pk')
    questions_data = [
        {
            "id": question.pk, 
            "text": question.text
        } for question in questions
    ]
    return Response(questions_data)


@api_view(['POST'])
@transaction.atomic
def submit_answers(request):
    try:
        user = request.user
        answers_data = request.data
        
        form_submission = FormSubmission.objects.create(user=user)
        
        total_score = 0
        total_questions = len(answers_data)

        questions = Question.objects.all()
        questions_data = {question.pk: question for question in questions}
        
        with transaction.atomic():
            for answer_data in answers_data:
                question_id = answer_data['question']
                answer_value = answer_data['answer']
                
                question = questions_data[question_id]
                
                if question.reverse_scoring:
                    answer_value = 7 - answer_value
                
                Answer.objects.create(
                    form_submission=form_submission,
                    question=question,
                    user=user,
                    value=answer_value
                )
                
                total_score += answer_value
        
        final_score = total_score / total_questions
        
        form_submission.score = final_score
        form_submission.save(update_fields=['score'])
        
        return Response({"success": True, "score": final_score}, status=status.HTTP_201_CREATED)
    
    except Exception as e:
        return Response({"success": False, "error": str(e)}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
def get_user_submissions(request):
    user = request.user
    submissions = FormSubmission.objects.filter(user=user).order_by('submission_date')
    
    submissions_data = [
        {
            "id": submission.pk,
            "submission_date": submission.submission_date,
            "score": submission.score
        }
        for submission in submissions
    ]
    
    return Response(submissions_data)