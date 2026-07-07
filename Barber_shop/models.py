from django.db import models


class Booking(models.Model):
    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    email = models.EmailField()
    date = models.DateField()
    time = models.TimeField()
    branch = models.CharField(max_length=50)
    number_of_people = models.IntegerField()
    service = models.CharField(max_length=100)
    message = models.TextField(blank=True, null=True)
    booked_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.name} - {self.date} at {self.time}'


class Review(models.Model):
    SERVICE_CHOICES = [
        ('Haircut', 'Haircut'),
        ('Beard Trim', 'Beard Trim'),
        ('Razor Cut', 'Razor Cut'),
        ('Shaves', 'Shaves'),
        ('Styling/Color', 'Styling / Color'),
        ('Kids Haircut', 'Kids Haircut'),
        ('Other', 'Other'),
    ]

    RATING_CHOICES = [(i, f'{i} Star{"s" if i > 1 else ""}') for i in range(1, 6)]

    name = models.CharField(max_length=100)
    service = models.CharField(max_length=50, choices=SERVICE_CHOICES, default='Haircut')
    rating = models.IntegerField(choices=RATING_CHOICES, default=5)
    review_text = models.TextField(max_length=500)
    avatar_letter = models.CharField(max_length=1, blank=True)
    approved = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if self.name:
            self.avatar_letter = self.name[0].upper()
        super().save(*args, **kwargs)

    def __str__(self):
        return f'{self.name} ({self.rating}\u2605) - {self.service}'

    class Meta:
        ordering = ['-created_at']