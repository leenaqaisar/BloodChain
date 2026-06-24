BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[Donor] (
    [id] INT NOT NULL IDENTITY(1,1),
    [fullName] NVARCHAR(1000) NOT NULL,
    [email] NVARCHAR(1000) NOT NULL,
    [bloodGroup] NVARCHAR(1000) NOT NULL,
    [phoneNumber] NVARCHAR(1000) NOT NULL,
    [city] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [Donor_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [Donor_email_key] UNIQUE NONCLUSTERED ([email])
);

-- CreateTable
CREATE TABLE [dbo].[Donation] (
    [id] INT NOT NULL IDENTITY(1,1),
    [bloodType] NVARCHAR(1000) NOT NULL,
    [volume] INT NOT NULL,
    [collectionDate] DATETIME2 NOT NULL CONSTRAINT [Donation_collectionDate_df] DEFAULT CURRENT_TIMESTAMP,
    [expiryDate] DATETIME2 NOT NULL,
    [donorId] INT NOT NULL,
    CONSTRAINT [Donation_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[Hospital] (
    [id] INT NOT NULL IDENTITY(1,1),
    [name] NVARCHAR(1000) NOT NULL,
    [city] NVARCHAR(1000) NOT NULL,
    [createdAt] DATETIME2 NOT NULL CONSTRAINT [Hospital_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [Hospital_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[BloodInventory] (
    [id] INT NOT NULL IDENTITY(1,1),
    [bloodType] NVARCHAR(1000) NOT NULL,
    [volume] INT NOT NULL,
    [expiryDate] DATETIME2 NOT NULL,
    [status] NVARCHAR(1000) NOT NULL,
    [donorId] INT NOT NULL,
    [hospitalId] INT NOT NULL,
    CONSTRAINT [BloodInventory_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[BloodRequest] (
    [id] INT NOT NULL IDENTITY(1,1),
    [bloodType] NVARCHAR(1000) NOT NULL,
    [quantity] INT NOT NULL,
    [urgencyLevel] NVARCHAR(1000) NOT NULL,
    [status] NVARCHAR(1000) NOT NULL CONSTRAINT [BloodRequest_status_df] DEFAULT 'Pending',
    [requestDate] DATETIME2 NOT NULL CONSTRAINT [BloodRequest_requestDate_df] DEFAULT CURRENT_TIMESTAMP,
    [hospitalId] INT NOT NULL,
    CONSTRAINT [BloodRequest_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- AddForeignKey
ALTER TABLE [dbo].[Donation] ADD CONSTRAINT [Donation_donorId_fkey] FOREIGN KEY ([donorId]) REFERENCES [dbo].[Donor]([id]) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[BloodInventory] ADD CONSTRAINT [BloodInventory_donorId_fkey] FOREIGN KEY ([donorId]) REFERENCES [dbo].[Donor]([id]) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[BloodInventory] ADD CONSTRAINT [BloodInventory_hospitalId_fkey] FOREIGN KEY ([hospitalId]) REFERENCES [dbo].[Hospital]([id]) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[BloodRequest] ADD CONSTRAINT [BloodRequest_hospitalId_fkey] FOREIGN KEY ([hospitalId]) REFERENCES [dbo].[Hospital]([id]) ON DELETE NO ACTION ON UPDATE CASCADE;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
