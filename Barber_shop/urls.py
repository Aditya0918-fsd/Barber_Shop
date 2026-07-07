
from django.contrib import admin
from django.urls import path
from .view import index, submit_review

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', index, name='index'),
    path('submit-review/', submit_review, name='submit_review'),
]
