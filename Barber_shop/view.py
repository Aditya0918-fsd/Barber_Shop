from django.shortcuts import render, redirect
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.core.mail import send_mail
from django.conf import settings
from django.contrib import messages
from Barber_shop.models import Booking, Review
import json


@csrf_exempt
def index(request):
    if request.method == 'POST':
        # ---- Booking form ----
        name = request.POST.get('name')
        phone = request.POST.get('phone')
        time = request.POST.get('time')
        branch = request.POST.get('branch')
        date = request.POST.get('date')
        number = request.POST.get('number')
        email = request.POST.get('email')
        service = request.POST.get('service')
        message = request.POST.get('message')

        if name and phone and time and branch and date and number and email and service:
            Booking.objects.create(
                name=name,
                phone=phone,
                email=email,
                date=date,
                time=time,
                branch=branch,
                number_of_people=number,
                service=service,
                message=message,
            )
            try:
                subject = 'Booking Confirmation'
                msg = (
                    f'Hi {name}, your booking of {service} has been confirmed '
                    f'for {date} at {time} at our {branch} branch.'
                )
                send_mail(subject, msg, 'raj.saha12200@gmail.com', [email], fail_silently=True)
            except Exception:
                pass
            messages.success(request, 'Booking successful!')
            return redirect('index')
        else:
            messages.error(request, 'All fields except message are required.')
            return redirect('index')

    # Fetch approved reviews for display
    reviews = Review.objects.filter(approved=True).order_by('-created_at')

    # Compute average rating
    if reviews.exists():
        avg_rating = sum(r.rating for r in reviews) / reviews.count()
        avg_rating_display = f'{avg_rating:.1f}'
    else:
        avg_rating_display = '5.0'

    return render(request, 'index.html', {
        'reviews': reviews,
        'review_count': reviews.count(),
        'avg_rating': avg_rating_display,
    })


@csrf_exempt
def submit_review(request):
    """AJAX endpoint to submit a review."""
    if request.method != 'POST':
        return JsonResponse({'success': False, 'error': 'Method not allowed'}, status=405)

    try:
        data = json.loads(request.body)
    except (json.JSONDecodeError, ValueError):
        data = request.POST

    name = (data.get('name') or '').strip()
    service = (data.get('service') or '').strip()
    rating = data.get('rating', 5)
    review_text = (data.get('review_text') or '').strip()

    # Basic validation
    errors = {}
    if not name:
        errors['name'] = 'Your name is required.'
    if not review_text or len(review_text) < 10:
        errors['review_text'] = 'Please write at least 10 characters.'
    if not service:
        errors['service'] = 'Please select a service.'
    try:
        rating = int(rating)
        if rating < 1 or rating > 5:
            raise ValueError
    except (TypeError, ValueError):
        errors['rating'] = 'Please select a valid rating.'

    if errors:
        return JsonResponse({'success': False, 'errors': errors}, status=400)

    review = Review.objects.create(
        name=name,
        service=service,
        rating=rating,
        review_text=review_text,
    )

    return JsonResponse({
        'success': True,
        'review': {
            'name': review.name,
            'avatar_letter': review.avatar_letter,
            'service': review.service,
            'rating': review.rating,
            'review_text': review.review_text,
            'created_at': review.created_at.strftime('%B %d, %Y'),
        }
    })